import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import BasicText from '../components/BasicText';

const OverDeAppScreen = () => {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header */}
      <View style={styles.card}>
        <BasicText style={styles.appTitle}> Literaire Route Gent</BasicText>
        <BasicText style={styles.version}>Versie 1.0.0</BasicText>
      </View>

      {/* Beschrijving */}
      <View style={styles.card}>
        <BasicText style={styles.title}> Over deze app</BasicText>
        <BasicText style={styles.description}>
          Literaire Route Gent is een mobiele applicatie die je doorheen Gent leidt langs
          belangrijke literaire plekken die gekoppeld zijn aan Vlaamse schrijvers en hun werken.
        </BasicText>
      </View>

      {/* Features */}
      <View style={styles.card}>
        <BasicText style={styles.title}>✨ Functies</BasicText>
        <BasicText style={styles.feature}>️ Interactieve kaart met alle literaire punten</BasicText>
        <BasicText style={styles.feature}> Neem foto's als bewijs van je bezoek</BasicText>
        <BasicText style={styles.feature}>❤️ Markeer je favoriete plekken</BasicText>
        <BasicText style={styles.feature}> GPS tracking naar elke locatie</BasicText>
        <BasicText style={styles.feature}> Volg je voortgang</BasicText>
      </View>

      {/* Punten */}
      <View style={styles.card}>
        <BasicText style={styles.title}> De 10 Literaire Punten</BasicText>
        <BasicText style={styles.pointItem}>
          1. Gravensteen - Cyriel Buysse
        </BasicText>
        <BasicText style={styles.pointItem}>2. Sint-Baafskathedraal - Hugo Claus</BasicText>
        <BasicText style={styles.pointItem}>3. Belfort van Gent - Karel van de Woestijne</BasicText>
        <BasicText style={styles.pointItem}>4. Korenmarkt - Stijn Streuvels</BasicText>
        <BasicText style={styles.pointItem}>5. Patershol - Louis Paul Boon</BasicText>
        <BasicText style={styles.pointItem}>6. Graslei & Korenlei - Maurice Maeterlinck</BasicText>
        <BasicText style={styles.pointItem}>7. Vrijdagmarkt - Hendrik Conscience</BasicText>
        <BasicText style={styles.pointItem}>8. Sint-Pietersplein - Stefan Hertmans</BasicText>
        <BasicText style={styles.pointItem}>9. STAM Stadsmuseum - Tom Lanoye</BasicText>
        <BasicText style={styles.pointItem}>10. Sint-Jacobskerk - Virginie Loveling</BasicText>
      </View>

      {/* Credits */}
      <View style={styles.card}>
        <BasicText style={styles.title}>‍ Ontwikkelaar</BasicText>
        <BasicText style={styles.credit}>Gemaakt door: Jelle DB050503</BasicText>
        <BasicText style={styles.credit}>School: HOGENT</BasicText>
        <BasicText style={styles.credit}>Vak: Mobile Development</BasicText>
      </View>

      {/* Technologie */}
      <View style={styles.card}>
        <BasicText style={styles.title}>⚙️ Technologie</BasicText>
        <BasicText style={styles.tech}>• React Native & Expo</BasicText>
        <BasicText style={styles.tech}>• TypeScript</BasicText>
        <BasicText style={styles.tech}>• Firebase (Auth & Firestore)</BasicText>
        <BasicText style={styles.tech}>• Redux + Redux Persist</BasicText>
        <BasicText style={styles.tech}>• Formik + Yup (Formulieren)</BasicText>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <BasicText style={styles.footerText}>
          Gemaakt met ❤️ voor liefhebbers van Vlaamse literatuur
        </BasicText>
      </View>
    </ScrollView>
  );
};

export default OverDeAppScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f0e8',
  },
  content: {
    padding: 16,
    paddingBottom: 24,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  appTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1a1a2e',
    fontFamily: 'Lora_600SemiBold',
    marginBottom: 4,
  },
  version: {
    fontSize: 12,
    color: '#999',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a2e',
    fontFamily: 'Lora_600SemiBold',
    marginBottom: 12,
  },
  description: {
    fontSize: 13,
    color: '#666',
    lineHeight: 20,
  },
  feature: {
    fontSize: 12,
    color: '#666',
    marginBottom: 8,
    lineHeight: 16,
  },
  pointItem: {
    fontSize: 12,
    color: '#666',
    marginBottom: 6,
    lineHeight: 16,
  },
  credit: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  tech: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 16,
  },
  footerText: {
    fontSize: 12,
    color: '#999',
    fontStyle: 'italic',
    textAlign: 'center',
  },
});
