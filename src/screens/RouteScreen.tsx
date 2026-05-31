import React, { useEffect, useState } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import * as Location from 'expo-location';
import BasicText from '../components/BasicText';
import BasicButton from '../components/BasicButton';
import { LiterairPunt } from '../types';
import { getPunt } from '../utils/firestoreService';
import { PuntenStackParamList } from '../types';

type Props = NativeStackScreenProps<PuntenStackParamList, 'Route'>;

interface LocationData {
  latitude: number;
  longitude: number;
}

const RouteScreen = ({ route }: Props) => {
  const { puntId } = route.params;
  const [punt, setPunt] = useState<LiterairPunt | null>(null);
  const [currentLocation, setCurrentLocation] = useState<LocationData | null>(null);
  const [afstand, setAfstand] = useState<number | null>(null);
  const [laadt, setLaadt] = useState(true);
  const [fout, setFout] = useState<string | null>(null);

   useEffect(() => {
    const initialize = async () => {
      try {
        setLaadt(true);

        // Laad punt details
        const puntData = await getPunt(puntId);
        if (!puntData) {
          setFout('Punt niet gevonden');
          return;
        }
        setPunt(puntData);

        // Vraag locatiepermissie
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
          setFout('Locatiepermissie geweigerd');
          return;
        }

        // Haal huidige locatie op
        const location = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.High,
        });

        const currentLoc = {
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
        };
        setCurrentLocation(currentLoc);

        // Bereken afstand (Haversine formule)
        const dist = calculateDistance(
          currentLoc.latitude,
          currentLoc.longitude,
          puntData.locatie.lat,
          puntData.locatie.lon,
        );
        setAfstand(dist);
      } catch (error) {
        console.error('Fout bij laden route:', error);
        setFout('Kon locatie niet bepalen');
      } finally {
        setLaadt(false);
      }
    };

    initialize();
  }, [puntId]);

   const calculateDistance = (
    lat1: number,
    lon1: number,
    lat2: number,
    lon2: number,
  ): number => {
    const R = 6371; // Aarde radius in km
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  if (laadt) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#c9a227" />
      </View>
    );
  }

  if (fout) {
    return (
      <View style={styles.centerContainer}>
        <BasicText style={styles.fout}>{fout}</BasicText>
      </View>
    );
  }

  if (!punt || !currentLocation) {
    return (
      <View style={styles.centerContainer}>
        <BasicText style={styles.fout}>Kon route niet laden</BasicText>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* Doel */}
      <View style={styles.card}>
        <BasicText style={styles.title}> Bestemming</BasicText>
        <BasicText style={styles.puntNaam}>{punt.naam}</BasicText>
        <BasicText style={styles.adres}>{punt.adres}</BasicText>
      </View>

      {/* Afstand */}
      <View style={styles.card}>
        <BasicText style={styles.title}> Afstand</BasicText>
        {afstand !== null && (
          <View style={styles.afstandBox}>
            <BasicText style={styles.afstandWaarde}>
              {afstand < 1
                ? `${Math.round(afstand * 1000)} meter`
                : `${afstand.toFixed(2)} km`}
            </BasicText>
            <BasicText style={styles.afstandSubtitle}>
              {afstand < 0.5
                ? 'Je bent er bijna!'
                : afstand < 2
                ? 'Redelijk dichtbij'
                : 'Nog even wandelen!'}
            </BasicText>
          </View>
        )}
      </View>

      {/* Coördinaten */}
      <View style={styles.card}>
        <BasicText style={styles.title}> Coördinaten</BasicText>

        <View style={styles.coordRow}>
          <BasicText style={styles.coordLabel}>Jouw locatie:</BasicText>
          <BasicText style={styles.coordValue}>
            {currentLocation.latitude.toFixed(5)}, {currentLocation.longitude.toFixed(5)}
          </BasicText>
        </View>

        <View style={styles.coordRow}>
          <BasicText style={styles.coordLabel}>Bestemming:</BasicText>
          <BasicText style={styles.coordValue}>
            {punt.locatie.lat.toFixed(5)}, {punt.locatie.lon.toFixed(5)}
          </BasicText>
        </View>
      </View>

      {/* Navigatie tips */}
      <View style={styles.card}>
        <BasicText style={styles.title}> Tips</BasicText>
        <BasicText style={styles.tip}>
          • Zet je GPS aan voor nauwkeurige tracking
        </BasicText>
        <BasicText style={styles.tip}>
          • Onderzoek de omgeving van {punt.naam}
        </BasicText>
        <BasicText style={styles.tip}>
          • Neem een foto als bewijs van je bezoek!
        </BasicText>
      </View>

       {/* Refresh button */}
       <BasicButton
         label=" Ververs locatie"
         variant="secundair"
         onPress={() => {
           navigation.push('Route', { puntId });
         }}
       />
    </ScrollView>
  );
};

export default RouteScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f0e8',
    padding: 12,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f0e8',
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a2e',
    fontFamily: 'Lora_600SemiBold',
    marginBottom: 8,
  },
  puntNaam: {
    fontSize: 18,
    fontWeight: '700',
    color: '#c9a227',
    marginBottom: 4,
  },
  adres: {
    fontSize: 13,
    color: '#666',
    lineHeight: 18,
  },
  afstandBox: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  afstandWaarde: {
    fontSize: 28,
    fontWeight: '700',
    color: '#c9a227',
    marginBottom: 4,
  },
  afstandSubtitle: {
    fontSize: 13,
    color: '#999',
  },
  coordRow: {
    marginBottom: 8,
  },
  coordLabel: {
    fontSize: 12,
    color: '#999',
    marginBottom: 2,
  },
  coordValue: {
    fontSize: 13,
    color: '#1a1a2e',
    fontFamily: 'Courier New',
  },
  tip: {
    fontSize: 12,
    color: '#666',
    marginBottom: 6,
    lineHeight: 16,
  },
  fout: {
    fontSize: 16,
    color: '#b94040',
  },
});
