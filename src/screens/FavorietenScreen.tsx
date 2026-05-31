import React from 'react';
import { View, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { useAppSelector, useAppDispatch } from '../hooks/reduxHooks';
import { toggleFavoriet } from '../store/favorieten/slice';
import BasicText from '../components/BasicText';
import { LiterairPunt } from '../types';

const FavorietenScreen = () => {
  const favorieten = useAppSelector((state) => state.favorieten.items);
  const dispatch = useAppDispatch();

  const handleToggleFavoriet = (punt: LiterairPunt) => {
    dispatch(toggleFavoriet(punt));
  };

  const renderFavoriet = ({ item }: { item: LiterairPunt }) => (
    <TouchableOpacity
      style={styles.item}
      onPress={() => handleToggleFavoriet(item)}
      activeOpacity={0.7}
    >
      <View style={styles.content}>
        <BasicText style={styles.naam}>{item.naam}</BasicText>
        <BasicText style={styles.auteur}>{item.auteur}</BasicText>
        <BasicText style={styles.adres}>{item.adres}</BasicText>
      </View>
      <View style={styles.actions}>
        <BasicText style={styles.hartemoji}>❤️</BasicText>
        <BasicText style={styles.badge}>{item.categorie}</BasicText>
      </View>
    </TouchableOpacity>
  );

  if (favorieten.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <BasicText style={styles.emptyIcon}>♡</BasicText>
        <BasicText style={styles.emptyTitle}>Geen favorieten</BasicText>
        <BasicText style={styles.emptyText}>Voeg literaire punten toe als favoriet</BasicText>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <BasicText style={styles.headerTitle}>❤️ Mijn Favorieten</BasicText>
        <BasicText style={styles.headerSubtitle}>{favorieten.length} punten</BasicText>
      </View>

      <FlatList
        data={favorieten}
        renderItem={renderFavoriet}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

export default FavorietenScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f0e8',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f0e8',
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a2e',
    fontFamily: 'Lora_600SemiBold',
  },
  emptyText: {
    fontSize: 13,
    color: '#999',
    marginTop: 8,
  },
  header: {
    backgroundColor: 'white',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1a1a2e',
    fontFamily: 'Lora_600SemiBold',
  },
  headerSubtitle: {
    fontSize: 13,
    color: '#999',
    marginTop: 4,
  },
  listContent: {
    padding: 12,
  },
  item: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 14,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#c9a227',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 2,
  },
  content: {
    flex: 1,
  },
  naam: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1a1a2e',
    fontFamily: 'Lora_600SemiBold',
    marginBottom: 2,
  },
  auteur: {
    fontSize: 11,
    color: '#c9a227',
    fontStyle: 'italic',
    marginBottom: 4,
  },
  adres: {
    fontSize: 11,
    color: '#666',
  },
  actions: {
    alignItems: 'center',
    marginLeft: 12,
  },
  hartemoji: {
    fontSize: 20,
    marginBottom: 4,
  },
  badge: {
    fontSize: 9,
    backgroundColor: '#ffe0e0',
    color: '#b94040',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
  },
});
