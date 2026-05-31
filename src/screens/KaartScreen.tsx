import React, { useEffect, useState, useMemo } from 'react';
import {
  View,
  StyleSheet,
  ActivityIndicator,
  Dimensions,
  TouchableOpacity,
  Modal,
  FlatList,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { WebView } from 'react-native-webview';
import * as Location from 'expo-location';
import BasicText from '../components/BasicText';
import { LiterairPunt, PuntCategorie } from '../types';
import { getAllePunten } from '../utils/firestoreService';
import { COLORS } from '../constants/colors';

// ============================================================
//  Alle beschikbare categorieën met emoji
// ============================================================
const CATEGORIEËN: { label: string; waarde: PuntCategorie; emoji: string }[] = [
  { label: 'Roman',      waarde: 'roman',      emoji: '📖' },
  { label: 'Poëzie',     waarde: 'poëzie',     emoji: '✍️' },
  { label: 'Toneel',     waarde: 'toneel',     emoji: '🎭' },
  { label: 'Essay',      waarde: 'essay',      emoji: '📝' },
  { label: 'Historisch', waarde: 'historisch', emoji: '🏛️' },
];

// ============================================================
//  Haversine afstand berekening (in km)
// ============================================================
const berekenAfstand = (
  lat1: number, lon1: number,
  lat2: number, lon2: number,
): number => {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
    Math.cos((lat2 * Math.PI) / 180) *
    Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};

// ============================================================
//  Nearest-neighbour: kortste route langs gegeven punten
// ============================================================
const berekenKortsteRoute = (
  startId: string,
  punten: LiterairPunt[],
): LiterairPunt[] => {
  const bezocht = new Set<string>();
  const route: LiterairPunt[] = [];
  const start = punten.find((p) => p.id === startId)!;
  route.push(start);
  bezocht.add(start.id);

  while (route.length < punten.length) {
    const huidig = route[route.length - 1];
    let dichtstbij: LiterairPunt | null = null;
    let minAfstand = Infinity;
    punten.forEach((punt) => {
      if (bezocht.has(punt.id)) return;
      const afstand = berekenAfstand(
        huidig.locatie.lat, huidig.locatie.lon,
        punt.locatie.lat, punt.locatie.lon,
      );
      if (afstand < minAfstand) {
        minAfstand = afstand;
        dichtstbij = punt;
      }
    });
    if (dichtstbij) {
      route.push(dichtstbij);
      bezocht.add(dichtstbij.id);
    }
  }
  return route;
};

const KaartScreen = () => {
  const [allePunten, setAllePunten] = useState<LiterairPunt[]>([]);
  const [laadt, setLaadt] = useState(true);
  const [fout, setFout] = useState<string | null>(null);

  // Filter state — lege set = alles zichtbaar
  const [actiefFilters, setActiefFilters] = useState<Set<PuntCategorie>>(new Set());

  // Route state
  const [route, setRoute] = useState<LiterairPunt[] | null>(null);
  const [totaleAfstand, setTotaleAfstand] = useState(0);
  const [toonStartModal, setToonStartModal] = useState(false);

  useEffect(() => {
    const initialize = async () => {
      try {
        setLaadt(true);
        const data = await getAllePunten();
        setAllePunten(data);
        await Location.requestForegroundPermissionsAsync();
      } catch (error) {
        console.error('Fout bij laden kaart:', error);
        setFout('Kon punten niet laden. Probeer opnieuw.');
      } finally {
        setLaadt(false);
      }
    };
    initialize();
  }, []);

  // Gefilterde punten — als geen filter actief: toon alles
  const gefilterdePunten = useMemo(() => {
    if (actiefFilters.size === 0) return allePunten;
    return allePunten.filter((p) => actiefFilters.has(p.categorie));
  }, [allePunten, actiefFilters]);

  // Toggle een categorie filter aan/uit
  const toggleFilter = (categorie: PuntCategorie) => {
    // Reset route bij filterwijziging
    setRoute(null);
    setActiefFilters((prev) => {
      const nieuw = new Set(prev);
      if (nieuw.has(categorie)) {
        nieuw.delete(categorie);
      } else {
        nieuw.add(categorie);
      }
      return nieuw;
    });
  };

  // Genereer kortste route langs gefilterde punten
  const genereerRoute = (startId: string) => {
    setToonStartModal(false);
    if (gefilterdePunten.length === 0) return;

    const kortsteRoute = berekenKortsteRoute(startId, gefilterdePunten);
    let totaal = 0;
    for (let i = 0; i < kortsteRoute.length - 1; i++) {
      totaal += berekenAfstand(
        kortsteRoute[i].locatie.lat, kortsteRoute[i].locatie.lon,
        kortsteRoute[i + 1].locatie.lat, kortsteRoute[i + 1].locatie.lon,
      );
    }
    setRoute(kortsteRoute);
    setTotaleAfstand(totaal);
  };

  const resetRoute = () => setRoute(null);

  if (laadt) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={COLORS.PRIMARY_GOLD} />
        <BasicText style={styles.laadText}>Kaart laden...</BasicText>
      </View>
    );
  }

  if (fout) {
    return (
      <View style={styles.centerContainer}>
        <BasicText style={styles.foutText}>{fout}</BasicText>
      </View>
    );
  }

  // Bouw Leaflet HTML
  const routeCoords = route
    ? route.map((p) => [p.locatie.lat, p.locatie.lon])
    : [];

  const routeIds = route ? route.map((p) => p.id) : [];
  const allePuntenIds = allePunten.map((p) => p.id);

  const kaartHtml = `
    <html><head>
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <link rel="stylesheet" href="https://unpkg.com/leaflet/dist/leaflet.css"/>
      <script src="https://unpkg.com/leaflet/dist/leaflet.js"></script>
      <style>
        body, #map { margin: 0; height: 100vh; width: 100vw; }
        .route-label {
          background: #1a1a2e; color: #c9a227;
          border: 2px solid #c9a227; border-radius: 50%;
          width: 22px; height: 22px;
          display: flex; align-items: center; justify-content: center;
          font-weight: bold; font-size: 11px; font-family: serif;
        }
      </style>
    </head><body>
      <div id="map"></div>
      <script>
        var map = L.map('map').setView([51.0543, 3.7174], 14);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '© OpenStreetMap'
        }).addTo(map);

        var gefilterdePunten = ${JSON.stringify(
          gefilterdePunten.map((p) => ({
            id: p.id,
            lat: p.locatie.lat,
            lon: p.locatie.lon,
            naam: p.naam,
            auteur: p.auteur,
            categorie: p.categorie,
            jaar: p.jaar,
          })),
        )};

        var routeIds = ${JSON.stringify(routeIds)};
        var routeCoords = ${JSON.stringify(routeCoords)};
        var isRoute = routeIds.length > 0;

        // Categorie kleuren
        var categorieKleuren = {
          'roman':      '#c9a227',
          'poëzie':     '#7c5cbf',
          'toneel':     '#2196F3',
          'essay':      '#4caf50',
          'historisch': '#b94040',
        };

        // Route polyline
        if (isRoute && routeCoords.length > 0) {
          L.polyline(routeCoords, {
            color: '#c9a227', weight: 4,
            opacity: 0.85, dashArray: '8, 6',
          }).addTo(map);
          map.fitBounds(routeCoords, { padding: [50, 50] });
        }

        // Markers
        gefilterdePunten.forEach(function(p) {
          var routeIndex = routeIds.indexOf(p.id);
          var isInRoute = routeIndex >= 0;
          var kleur = categorieKleuren[p.categorie] || '#c9a227';

          var iconHtml = isInRoute
            ? '<div class="route-label">' + (routeIndex + 1) + '</div>'
            : '<div style="background:' + kleur + ';width:14px;height:14px;border-radius:50%;border:2px solid #1a1a2e;box-shadow:0 2px 4px rgba(0,0,0,0.4);"></div>';

          var marker = L.marker([p.lat, p.lon], {
            icon: L.divIcon({
              className: '',
              html: iconHtml,
              iconSize: isInRoute ? [22, 22] : [14, 14],
              iconAnchor: isInRoute ? [11, 11] : [7, 7],
            })
          }).addTo(map);

          var startLabel = (isInRoute && routeIndex === 0) ? ' 🚩 Start' : '';
          marker.bindPopup(
            '<div style="font-family:serif;min-width:160px">' +
            (isInRoute ? '<b style="color:#c9a227">Stop ' + (routeIndex + 1) + startLabel + '</b><br/>' : '') +
            '<b style="font-size:15px;color:#1a1a2e">' + p.naam + '</b><br/>' +
            '<span style="color:' + kleur + ';font-style:italic;font-size:12px">' + p.auteur + '</span><br/>' +
            '<small style="color:#666">' + p.categorie + ' · ' + p.jaar + '</small>' +
            '</div>'
          );
        });
      </script>
    </body></html>
  `;

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.headerOverlay}>
        <BasicText style={styles.headerTitel}>📖 Literaire Route Gent</BasicText>
        <BasicText style={styles.headerAantal}>
          {gefilterdePunten.length}/{allePunten.length} punten
        </BasicText>
      </View>

      {/* Filter chips */}
      <View style={styles.filterOverlay}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterScroll}
        >
          {/* "Alles" chip */}
          <TouchableOpacity
            style={[
              styles.filterChip,
              actiefFilters.size === 0 && styles.filterChipActief,
            ]}
            onPress={() => {
              setRoute(null);
              setActiefFilters(new Set());
            }}
          >
            <BasicText
              style={[
                styles.filterChipTekst,
                actiefFilters.size === 0 && styles.filterChipTekstActief,
              ]}
            >
              🗺️ Alles
            </BasicText>
          </TouchableOpacity>

          {/* Categorie chips */}
          {CATEGORIEËN.map((cat) => {
            const isActief = actiefFilters.has(cat.waarde);
            return (
              <TouchableOpacity
                key={cat.waarde}
                style={[styles.filterChip, isActief && styles.filterChipActief]}
                onPress={() => toggleFilter(cat.waarde)}
              >
                <BasicText
                  style={[
                    styles.filterChipTekst,
                    isActief && styles.filterChipTekstActief,
                  ]}
                >
                  {cat.emoji} {cat.label}
                </BasicText>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Kaart */}
      <WebView
        style={styles.kaart}
        source={{ html: kaartHtml }}
        originWhitelist={['*']}
      />

      {/* Route info banner */}
      {route && (
        <View style={styles.routeBanner}>
          <View style={styles.routeInfo}>
            <BasicText style={styles.routeInfoTekst}>
              🗺️ {route.length} stops · {totaleAfstand.toFixed(1)} km
            </BasicText>
            <BasicText style={styles.routeStartTekst}>
              🚩 Start: {route[0].naam}
            </BasicText>
            {actiefFilters.size > 0 && (
              <BasicText style={styles.routeFilterTekst}>
                Filter: {Array.from(actiefFilters).join(', ')}
              </BasicText>
            )}
          </View>
          <TouchableOpacity onPress={resetRoute} style={styles.resetKnop}>
            <BasicText style={styles.resetKnopTekst}>✕</BasicText>
          </TouchableOpacity>
        </View>
      )}

      {/* Genereer route knop */}
      {!route && (
        <TouchableOpacity
          style={[
            styles.routeKnop,
            gefilterdePunten.length === 0 && styles.routeKnopDisabled,
          ]}
          onPress={() => gefilterdePunten.length > 0 && setToonStartModal(true)}
          disabled={gefilterdePunten.length === 0}
        >
          <BasicText style={styles.routeKnopTekst}>
            {gefilterdePunten.length === 0
              ? '⚠️ Geen punten in filter'
              : `🗺️ Genereer Route (${gefilterdePunten.length} punten)`}
          </BasicText>
        </TouchableOpacity>
      )}

      {/* Startpunt modal */}
      <Modal
        visible={toonStartModal}
        animationType="slide"
        transparent
        onRequestClose={() => setToonStartModal(false)}
      >
        <View style={styles.modalOverlay}>
          <SafeAreaView style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <View>
                <BasicText style={styles.modalTitel}>Kies je startpunt</BasicText>
                {actiefFilters.size > 0 && (
                  <BasicText style={styles.modalSubtitel}>
                    Filter: {Array.from(actiefFilters).map((f) => {
                      const cat = CATEGORIEËN.find((c) => c.waarde === f);
                      return cat ? `${cat.emoji} ${cat.label}` : f;
                    }).join(' · ')}
                  </BasicText>
                )}
              </View>
              <TouchableOpacity onPress={() => setToonStartModal(false)}>
                <BasicText style={styles.modalSluit}>✕</BasicText>
              </TouchableOpacity>
            </View>

            <FlatList
              data={gefilterdePunten}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => {
                const cat = CATEGORIEËN.find((c) => c.waarde === item.categorie);
                return (
                  <TouchableOpacity
                    style={styles.startPuntItem}
                    onPress={() => genereerRoute(item.id)}
                  >
                    <View style={styles.startPuntLinks}>
                      <BasicText style={styles.startPuntEmoji}>
                        {cat?.emoji ?? '📍'}
                      </BasicText>
                      <View>
                        <BasicText style={styles.startPuntNaam}>{item.naam}</BasicText>
                        <BasicText style={styles.startPuntAuteur}>{item.auteur}</BasicText>
                      </View>
                    </View>
                    <BasicText style={styles.startPuntCategorie}>
                      {item.categorie}
                    </BasicText>
                  </TouchableOpacity>
                );
              }}
              ItemSeparatorComponent={() => <View style={styles.separator} />}
            />
          </SafeAreaView>
        </View>
      </Modal>
    </View>
  );
};

export default KaartScreen;

const styles = StyleSheet.create({
  container: { flex: 1 },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.BG_PRIMARY,
    gap: 12,
  },
  kaart: {
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').height,
  },
  // Header
  headerOverlay: {
    position: 'absolute',
    top: 12, left: 12, right: 12,
    zIndex: 10,
    backgroundColor: COLORS.PRIMARY_DARK,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    opacity: 0.92,
  },
  headerTitel: {
    color: COLORS.TEXT_LIGHT,
    fontSize: 14,
    fontFamily: 'Lora_600SemiBold',
  },
  headerAantal: {
    color: COLORS.PRIMARY_GOLD,
    fontSize: 12,
  },
  // Filter chips
  filterOverlay: {
    position: 'absolute',
    top: 62,
    left: 0, right: 0,
    zIndex: 10,
  },
  filterScroll: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    gap: 6,
  },
  filterChip: {
    backgroundColor: 'rgba(26,26,46,0.85)',
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: 'rgba(201,162,39,0.4)',
    marginRight: 6,
  },
  filterChipActief: {
    backgroundColor: COLORS.PRIMARY_GOLD,
    borderColor: COLORS.PRIMARY_GOLD,
  },
  filterChipTekst: {
    color: COLORS.TEXT_LIGHT,
    fontSize: 12,
    fontFamily: 'Lora_400Regular',
  },
  filterChipTekstActief: {
    color: COLORS.PRIMARY_DARK,
    fontFamily: 'Lora_600SemiBold',
  },
  // Route knop
  routeKnop: {
    position: 'absolute',
    bottom: 30,
    alignSelf: 'center',
    backgroundColor: COLORS.PRIMARY_GOLD,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 24,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  routeKnopDisabled: {
    backgroundColor: COLORS.TEXT_DISABLED,
  },
  routeKnopTekst: {
    color: COLORS.PRIMARY_DARK,
    fontSize: 13,
    fontFamily: 'Lora_600SemiBold',
  },
  // Route banner
  routeBanner: {
    position: 'absolute',
    bottom: 20, left: 16, right: 16,
    backgroundColor: COLORS.PRIMARY_DARK,
    borderRadius: 12,
    padding: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.PRIMARY_GOLD,
    elevation: 5,
  },
  routeInfo: { flex: 1 },
  routeInfoTekst: {
    color: COLORS.PRIMARY_GOLD,
    fontSize: 14,
    fontFamily: 'Lora_600SemiBold',
  },
  routeStartTekst: {
    color: COLORS.TEXT_LIGHT,
    fontSize: 12,
    marginTop: 2,
  },
  routeFilterTekst: {
    color: COLORS.PRIMARY_GOLD,
    fontSize: 11,
    fontStyle: 'italic',
    marginTop: 2,
    opacity: 0.8,
  },
  resetKnop: {
    width: 30, height: 30,
    borderRadius: 15,
    backgroundColor: COLORS.ERROR,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
  },
  resetKnopTekst: {
    color: COLORS.TEXT_LIGHT,
    fontSize: 14,
    fontFamily: 'Lora_600SemiBold',
  },
  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    backgroundColor: COLORS.BG_PRIMARY,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '75%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.BORDER,
  },
  modalTitel: {
    fontSize: 18,
    fontFamily: 'Lora_600SemiBold',
    color: COLORS.PRIMARY_DARK,
  },
  modalSubtitel: {
    fontSize: 12,
    color: COLORS.PRIMARY_GOLD,
    marginTop: 2,
  },
  modalSluit: {
    fontSize: 18,
    color: COLORS.TEXT_SECONDARY,
    padding: 4,
  },
  startPuntItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  startPuntLinks: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 10,
  },
  startPuntEmoji: {
    fontSize: 20,
  },
  startPuntNaam: {
    fontSize: 15,
    fontFamily: 'Lora_600SemiBold',
    color: COLORS.PRIMARY_DARK,
  },
  startPuntAuteur: {
    fontSize: 12,
    color: COLORS.PRIMARY_GOLD,
    fontStyle: 'italic',
    marginTop: 2,
  },
  startPuntCategorie: {
    fontSize: 11,
    color: COLORS.TEXT_SECONDARY,
    backgroundColor: COLORS.BG_PRIMARY,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
  },
  separator: {
    height: 1,
    backgroundColor: COLORS.BORDER,
    marginHorizontal: 16,
  },
  laadText: { color: COLORS.TEXT_SECONDARY, fontSize: 14 },
  foutText: { color: COLORS.ERROR, fontSize: 14 },
});