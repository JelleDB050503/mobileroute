import React, { useRef, useState, useEffect } from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { CameraView, useCameraPermissions } from 'expo-camera';
import BasicText from '../components/BasicText';
import BasicButton from '../components/BasicButton';
import { PuntenStackParamList } from '../types';
import { voegBezoekToe, getPunt } from '../utils/firestoreService';
import { auth } from '../config/firebase';
import { useAppDispatch } from '../hooks/reduxHooks';
import { markeerBezocht } from '../store/bezocht/slice';
import { LiterairPunt } from '../types';

type Props = NativeStackScreenProps<PuntenStackParamList, 'Camera'>;

const CameraScreen = ({ route, navigation }: Props) => {
  const { puntId } = route.params;
  const cameraRef = useRef<CameraView>(null);
  const [permission, requestPermission] = useCameraPermissions();
  const [isTakingPicture, setIsTakingPicture] = useState(false);
  const [punt, setPunt] = useState<LiterairPunt | null>(null);
  const dispatch = useAppDispatch();

   useEffect(() => {
    const initialize = async () => {
      try {
        const puntData = await getPunt(puntId);
        setPunt(puntData);
      } catch (error) {
        console.error('Fout bij laden punt:', error);
        Alert.alert('Fout', 'Kon punt niet laden');
      }
    };

    initialize();
  }, [puntId]);

   const handleCameraPermission = async () => {
    if (permission?.granted) return;
    const { granted } = await requestPermission();
    if (!granted) {
      Alert.alert(
        'Camera Permission',
        'We need permission to access your camera',
      );
    }
  };

   const takePicture = async () => {
    if (!cameraRef.current) return;

    try {
      setIsTakingPicture(true);

      // Neem foto
      const photo = await cameraRef.current.takePictureAsync();
      console.log('Photo taken:', photo.uri);

      // Sla bezoek op in Firestore
      if (auth.currentUser?.uid) {
        await voegBezoekToe(auth.currentUser.uid, puntId, photo.uri);

        // Update Redux
        dispatch(markeerBezocht(puntId));

        // Success feedback
        Alert.alert('Succes!', 'Je bezoek is opgeslagen. Proficiat!', [
          {
            text: 'Terug',
            onPress: () => navigation.goBack(),
          },
        ]);
      }
    } catch (error) {
      console.error('Fout bij nemen foto:', error);
      Alert.alert('Fout', 'Kon foto niet nemen');
    } finally {
      setIsTakingPicture(false);
    }
  };

   if (!permission) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#c9a227" />
      </View>
    );
  }

   if (!permission.granted) {
    return (
      <View style={styles.centerContainer}>
        <BasicText style={styles.message}>
          We need camera permission to take photos
        </BasicText>
        <BasicButton
          label="Grant Permission"
          variant="primair"
          onPress={handleCameraPermission}
        />
      </View>
    );
  }

   return (
     <View style={styles.container}>
      {/* Camera */}
      <CameraView ref={cameraRef} style={styles.camera} facing="back" />

      {/* Info overlay */}
      <View style={styles.infoOverlay}>
        <BasicText style={styles.infoTitle}>{punt?.naam || 'Neem een foto'}</BasicText>
        <BasicText style={styles.infoSubtitle}>
          Neem een foto als bewijs van je bezoek
        </BasicText>
      </View>

      {/* Controls */}
      <View style={styles.controlsContainer}>
        <TouchableOpacity
          style={[
            styles.captureButton,
            isTakingPicture && styles.captureButtonDisabled,
          ]}
          onPress={takePicture}
          disabled={isTakingPicture}
        >
          {isTakingPicture ? (
            <ActivityIndicator color="white" />
          ) : (
            <BasicText style={styles.captureButtonText}></BasicText>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default CameraScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f0e8',
  },
  camera: {
    flex: 1,
  },
  infoOverlay: {
    position: 'absolute',
    top: 40,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    padding: 16,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: 'white',
    fontFamily: 'Lora_600SemiBold',
  },
  infoSubtitle: {
    fontSize: 12,
    color: '#e8d5b7',
    marginTop: 4,
  },
  controlsContainer: {
    position: 'absolute',
    bottom: 40,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  captureButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#c9a227',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  captureButtonDisabled: {
    opacity: 0.6,
  },
  captureButtonText: {
    fontSize: 32,
  },
  message: {
    fontSize: 14,
    color: '#1a1a2e',
    textAlign: 'center',
    marginBottom: 16,
  },
});
