import React, { useEffect, useState } from 'react';
import {
  View,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import BasicText from '../components/BasicText';
import { LiterairPunt } from '../types';
import { getAllePunten } from '../utils/firestoreService';
import { PuntenStackParamList } from '../types';

type Props = NativeStackScreenProps<PuntenStackParamList, 'PuntenLijst'>;

const PuntenListScreen = ({ navigation }: Props) => {
  const [punten, setPunten] = useState<LiterairPunt[]>([]);
  const [laadt, setLaadt] = useState(true);
  const [fout, setFout] = useState<string | null>(null);

   useEffect(() => {
    const laadPunten = async () => {
      try {
        setLaadt(true);
        const data = await getAllePunten();
        setPunten(data);
      } catch (error) {
        console.error('Fout bij laden punten:', error);
        setFout('Kon punten niet laden');
      } finally {
        setLaadt(false);
      }
    };

    laadPunten();
  }, []);

   const goToDetail = (punt: LiterairPunt) => {
    navigation.navigate('PuntDetail', { puntId: punt.id });
  };

   const renderPuntItem = ({ item }: { item: LiterairPunt }) => (
    <TouchableOpacity
      style={styles.puntItem}
      onPress={() => goToDetail(item)}
      activeOpacity={0.7}
    >
      <BasicText style={styles.puntNaam}>{item.naam}</BasicText>
      <BasicText style={styles.puntAuteur}>van {item.auteur}</BasicText>
      <BasicText style={styles.puntBeschrijving} numberOfLines={2}>
        {item.beschrijving}
      </BasicText>
      <View style={styles.puntFooter}>
        <BasicText style={styles.puntCategorie}>{item.categorie}</BasicText>
        <BasicText style={styles.puntJaar}>{item.jaar}</BasicText>
      </View>
    </TouchableOpacity>
  );

   // Loading state
   if (laadt) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#c9a227" />
      </View>
    );
  }

  // Error state
  if (fout) {
    return (
      <View style={styles.centerContainer}>
        <BasicText style={styles.fout}>{fout}</BasicText>
      </View>
    );
  }

  // Empty state
  if (punten.length === 0) {
    return (
      <View style={styles.centerContainer}>
        <BasicText style={styles.leeg}>Geen punten gevonden</BasicText>
      </View>
    );
  }

  // Render: FlatList met alle punten
  return (
    <View style={styles.container}>
      <FlatList
        data={punten}
        renderItem={renderPuntItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

export default PuntenListScreen;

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
  listContent: {
    padding: 12,
  },
  puntItem: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#c9a227',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  puntNaam: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a2e',
    fontFamily: 'Lora_600SemiBold',
    marginBottom: 4,
  },
  puntAuteur: {
    fontSize: 14,
    color: '#c9a227',
    fontStyle: 'italic',
    marginBottom: 8,
  },
  puntBeschrijving: {
    fontSize: 13,
    color: '#666',
    lineHeight: 18,
    marginBottom: 8,
  },
  puntFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  puntCategorie: {
    fontSize: 11,
    backgroundColor: '#f5f0e8',
    color: '#1a1a2e',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    overflow: 'hidden',
  },
  puntJaar: {
    fontSize: 12,
    color: '#999',
  },
  fout: {
    fontSize: 16,
    color: '#b94040',
  },
  leeg: {
    fontSize: 16,
    color: '#999',
  },
});
