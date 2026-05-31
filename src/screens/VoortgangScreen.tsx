import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import BasicText from '../components/BasicText';
import { useAppSelector } from '../hooks/reduxHooks';
import { useAantalBezocht } from '../hooks/useVoortgang';

const VoortgangScreen = () => {
  const aantalBezocht = useAantalBezocht();
  const totalPunten = 10; // Total literature points
  const percentage = Math.round((aantalBezocht / totalPunten) * 100);

  const aantalFavorieten = useAppSelector(
    (state) => state.favorieten.items.length,
  );

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Voortgang */}
      <View style={styles.card}>
        <BasicText style={styles.title}> Je voortgang</BasicText>

        {/* Voortgangsbalk */}
        <View style={styles.progressContainer}>
          <View style={styles.progressLabel}>
            <BasicText style={styles.progressText}>
              {aantalBezocht} van {totalPunten} punten bezocht
            </BasicText>
            <BasicText style={styles.progressPercent}>{percentage}%</BasicText>
          </View>
          <View style={styles.progressBar}>
            <View
              style={[
                styles.progressFill,
                { width: `${percentage}%` },
              ]}
            />
          </View>
        </View>

        {/* Motivatie */}
        {aantalBezocht === 0 && (
          <BasicText style={styles.motivatie}>
             Begin jouw literaire avontuur! Klik op "Neem foto" om je eerste bezoek vast te leggen.
          </BasicText>
        )}
        {aantalBezocht > 0 && aantalBezocht < 5 && (
          <BasicText style={styles.motivatie}>
             Goed bezig! Je hebt al {aantalBezocht} punten bezocht.
          </BasicText>
        )}
        {aantalBezocht >= 5 && aantalBezocht < 10 && (
          <BasicText style={styles.motivatie}>
            ⭐ Indrukwekkend! Je bent halfweg. Nog {totalPunten - aantalBezocht} punten te gaan!
          </BasicText>
        )}
        {aantalBezocht === 10 && (
          <BasicText style={styles.motivatieSuccess}>
             Proficiat! Je hebt alle literaire punten bezocht!
          </BasicText>
        )}
      </View>

      {/* Statistieken */}
      <View style={styles.card}>
        <BasicText style={styles.title}> Statistieken</BasicText>

        <View style={styles.statRow}>
          <BasicText style={styles.statLabel}>Bezochte punten:</BasicText>
          <BasicText style={styles.statValue}>{aantalBezocht}</BasicText>
        </View>

        <View style={styles.statRow}>
          <BasicText style={styles.statLabel}>Favorieten:</BasicText>
          <BasicText style={styles.statValue}>{aantalFavorieten}</BasicText>
        </View>

        <View style={styles.statRow}>
          <BasicText style={styles.statLabel}>Voortgang:</BasicText>
          <BasicText style={styles.statValue}>{percentage}%</BasicText>
        </View>
      </View>

      {/* Badges */}
      <View style={styles.card}>
        <BasicText style={styles.title}> Achievements</BasicText>

        {aantalBezocht >= 1 && (
          <View style={styles.badge}>
            <BasicText style={styles.badgeIcon}></BasicText>
            <View style={{ flex: 1 }}>
              <BasicText style={styles.badgeTitle}>Eerste stap</BasicText>
              <BasicText style={styles.badgeDesc}>Je hebt je eerste punt bezocht</BasicText>
            </View>
          </View>
        )}

        {aantalBezocht >= 5 && (
          <View style={styles.badge}>
            <BasicText style={styles.badgeIcon}></BasicText>
            <View style={{ flex: 1 }}>
              <BasicText style={styles.badgeTitle}>Halfweg</BasicText>
              <BasicText style={styles.badgeDesc}>Je hebt 5 punten bezocht</BasicText>
            </View>
          </View>
        )}

        {aantalBezocht === 10 && (
          <View style={styles.badge}>
            <BasicText style={styles.badgeIcon}></BasicText>
            <View style={{ flex: 1 }}>
              <BasicText style={styles.badgeTitle}>Literatuurfanaat</BasicText>
              <BasicText style={styles.badgeDesc}>Je hebt alle punten bezocht!</BasicText>
            </View>
          </View>
        )}

        {aantalBezocht === 0 && (
          <BasicText style={styles.noBadge}>
            Begin met het bezoeken van punten om achievements te ontgrendelen
          </BasicText>
        )}
      </View>
    </ScrollView>
  );
};

export default VoortgangScreen;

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
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a2e',
    fontFamily: 'Lora_600SemiBold',
    marginBottom: 12,
  },
  progressContainer: {
    marginBottom: 12,
  },
  progressLabel: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  progressText: {
    fontSize: 13,
    color: '#666',
    fontWeight: '500',
  },
  progressPercent: {
    fontSize: 13,
    color: '#c9a227',
    fontWeight: '600',
  },
  progressBar: {
    height: 8,
    backgroundColor: '#e0e0e0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#c9a227',
  },
  motivatie: {
    fontSize: 12,
    color: '#666',
    marginTop: 12,
    lineHeight: 16,
  },
  motivatieSuccess: {
    fontSize: 13,
    color: '#4caf50',
    fontWeight: '600',
    marginTop: 12,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  statLabel: {
    fontSize: 13,
    color: '#666',
  },
  statValue: {
    fontSize: 13,
    fontWeight: '600',
    color: '#c9a227',
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  badgeIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  badgeTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1a1a2e',
  },
  badgeDesc: {
    fontSize: 11,
    color: '#999',
    marginTop: 2,
  },
  noBadge: {
    fontSize: 12,
    color: '#999',
    fontStyle: 'italic',
  },
});
