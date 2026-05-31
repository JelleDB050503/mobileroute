import React, { useEffect, useState } from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Image,
  ActivityIndicator,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import BasicText from '../components/BasicText';
import BasicButton from '../components/BasicButton';
import { LiterairPunt } from '../types';
import { getPunt } from '../utils/firestoreService';
import { PuntenStackParamList } from '../types';
import { useAppDispatch, useAppSelector } from '../hooks/reduxHooks';
import { toggleFavoriet } from '../store/favorieten/slice';
import { markeerBezocht } from '../store/bezocht/slice';
import { useIsInFavorieten } from '../hooks/useIsInFavorieten';
import { useIsBezocht } from '../hooks/useVoortgang';

type Props = NativeStackScreenProps<PuntenStackParamList, 'PuntDetail'>;

const PuntDetailScreen = ({ route, navigation }: Props) => {
  const { puntId } = route.params;
  const [punt, setPunt] = useState<LiterairPunt | null>(null);
  const [laadt, setLaadt] = useState(true);
  const dispatch = useAppDispatch();
  const isFavoriet = useAppSelector(
    (state) => state.favorieten.items.some((p) => p.id === puntId),
  );
  const isBezocht = useAppSelector((state) =>
    state.bezocht.puntIds.includes(puntId),
  );

  useEffect(() => {
    const laadPunt = async () => {
      try {
        setLaadt(true);
        const data = await getPunt(puntId);
        setPunt(data);
      } catch (error) {
        console.error('Fout bij laden punt:', error);
      } finally {
        setLaadt(false);
      }
    };

    laadPunt();
  }, [puntId]);

  const toggleFav = () => {
    if (punt) {
      dispatch(toggleFavoriet(punt));
    }
  };

  const markVisited = () => {
    dispatch(markeerBezocht(puntId));
  };

  const goToRoute = () => {
    navigation.navigate('Route', { puntId });
  };

  const goToCamera = () => {
    navigation.navigate('Camera', { puntId });
  };

  if (laadt) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#c9a227" />
      </View>
    );
  }

  if (!punt) {
    return (
      <View style={styles.centerContainer}>
        <BasicText style={styles.fout}>Punt niet gevonden</BasicText>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Image
        source={{ uri: punt.afbeeldingUrl }}
        style={styles.afbeelding}
      />

      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View style={{ flex: 1 }}>
            <BasicText style={styles.naam}>{punt.naam}</BasicText>
            <BasicText style={styles.auteur}>{punt.auteur}</BasicText>
          </View>
          <TouchableOpacity
            onPress={toggleFav}
            style={[styles.favorietButton, isFavoriet && styles.favorietActive]}
          >
            <BasicText style={styles.favorietHart}>
              {isFavoriet ? '❤️' : '♡'}
            </BasicText>
          </TouchableOpacity>
        </View>

        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <BasicText style={styles.metaLabel}>Categorie</BasicText>
            <BasicText style={styles.metaValue}>{punt.categorie}</BasicText>
          </View>
          <View style={styles.metaItem}>
            <BasicText style={styles.metaLabel}>Jaar</BasicText>
            <BasicText style={styles.metaValue}>{punt.jaar}</BasicText>
          </View>
          <View style={styles.metaItem}>
            <BasicText style={styles.metaLabel}>Status</BasicText>
            <BasicText style={styles.metaValue}>
              {isBezocht ? '✓ Bezocht' : 'Niet bezocht'}
            </BasicText>
          </View>
        </View>
      </View>

      <View style={styles.content}>
        <BasicText style={styles.sectionTitle}>Over deze plek</BasicText>
        <BasicText style={styles.beschrijving}>{punt.beschrijving}</BasicText>

        <BasicText style={styles.sectionTitle}>Citaat</BasicText>
        <View style={styles.citaatBox}>
          <BasicText style={styles.citaat}>{punt.citaat}</BasicText>
        </View>

        <BasicText style={styles.sectionTitle}>Adres</BasicText>
        <BasicText style={styles.adres}>{punt.adres}</BasicText>

        <View style={styles.actiesContainer}>
          <BasicButton
            label={isBezocht ? '✓ Gemarkeerd' : 'Als bezocht markeren'}
            variant={isBezocht ? 'secundair' : 'primair'}
            onPress={markVisited}
            disabled={isBezocht}
          />
          <BasicButton
            label=" Bekijk route"
            variant="primair"
            onPress={goToRoute}
          />
          <BasicButton
            label=" Neem foto"
            variant="primair"
            onPress={goToCamera}
          />
        </View>
      </View>
    </ScrollView>
  );
};

export default PuntDetailScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f0e8',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f0e8',
  },
  afbeelding: {
    width: '100%',
    height: 250,
    backgroundColor: '#e0e0e0',
  },
  header: {
    backgroundColor: 'white',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  naam: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1a1a2e',
    fontFamily: 'Lora_600SemiBold',
    marginBottom: 4,
  },
  auteur: {
    fontSize: 14,
    color: '#c9a227',
    fontStyle: 'italic',
  },
  favorietButton: {
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 25,
    backgroundColor: '#f5f0e8',
  },
  favorietActive: {
    backgroundColor: '#ffe0e0',
  },
  favorietHart: {
    fontSize: 24,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  metaItem: {
    alignItems: 'center',
  },
  metaLabel: {
    fontSize: 11,
    color: '#999',
    marginBottom: 2,
  },
  metaValue: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1a1a2e',
  },
  content: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a2e',
    fontFamily: 'Lora_600SemiBold',
    marginTop: 16,
    marginBottom: 8,
  },
  beschrijving: {
    fontSize: 13,
    color: '#666',
    lineHeight: 20,
  },
  citaatBox: {
    backgroundColor: 'white',
    borderLeftWidth: 4,
    borderLeftColor: '#c9a227',
    padding: 12,
    borderRadius: 4,
  },
  citaat: {
    fontSize: 13,
    fontStyle: 'italic',
    color: '#1a1a2e',
    lineHeight: 18,
  },
  adres: {
    fontSize: 13,
    color: '#666',
  },
  actiesContainer: {
    marginTop: 24,
    marginBottom: 24,
    gap: 12,
  },
  fout: {
    fontSize: 16,
    color: '#b94040',
  },
});
