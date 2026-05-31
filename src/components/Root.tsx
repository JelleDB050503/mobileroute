import React, { useEffect, useState, useRef } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { Provider as ReduxProvider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  useFonts,
  Lora_400Regular,
  Lora_600SemiBold,
} from '@expo-google-fonts/lora';
import * as SplashScreen from 'expo-splash-screen';

import { store, persistor } from '../store/store';
import { auth } from '../config/firebase';
import AuthStackNavigator from '../navigators/AuthStackNavigator';
import MainTabNavigator from '../navigators/MainTabNavigator';
import LoadingSpinner from './LoadingSpinner';
import { seedPuntenIfEmpty } from '../utils/firestoreService';

// AsyncStorage sleutel — moet overeenkomen met LoginScreen
const AANGEMELD_BLIJVEN_KEY = 'aangemeld_blijven';

SplashScreen.preventAutoHideAsync();

const Root = () => {
  const [isIngelogd, setIsIngelogd] = useState(false);
  const [fontsGeladen] = useFonts({
    Lora_400Regular,
    Lora_600SemiBold,
  });
  const [authLaadt, setAuthLaadt] = useState(true);
  const seedingAttempted = useRef(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          // Controleer of de gebruiker "aangemeld blijven" heeft aangevinkt
          const waarde = await AsyncStorage.getItem(AANGEMELD_BLIJVEN_KEY);
          const aangemeldBlijven = waarde === 'true';

          if (aangemeldBlijven) {
            // Sessie bewaren → gewoon ingelogd laten
            setIsIngelogd(true);
          } else {
            // Niet aangevinkt → altijd uitloggen bij opstarten
            console.log('[ROOT] Aangemeld blijven niet aangevinkt, uitloggen...');
            await signOut(auth);
            setIsIngelogd(false);
          }
        } catch (error) {
          console.error('[ROOT] Fout bij controleren aangemeld blijven:', error);
          // Bij fout: veilig uitloggen
          await signOut(auth);
          setIsIngelogd(false);
        }
      } else {
        // Geen user ingelogd
        setIsIngelogd(false);
      }
      setAuthLaadt(false);
    });

    return unsubscribe;
  }, []);

  useEffect(() => {
    if (fontsGeladen && !authLaadt) {
      SplashScreen.hideAsync();
    }
  }, [fontsGeladen, authLaadt]);

  // Seed aanroepen zodra gebruiker ingelogd is
  useEffect(() => {
    if (!authLaadt && isIngelogd && !seedingAttempted.current) {
      seedingAttempted.current = true;
      console.log('[ROOT] Auth ready, starting seed...');
      seedPuntenIfEmpty()
        .then(() => console.log('[ROOT] Seed voltooid'))
        .catch((err) => console.error('[ROOT] Seeding error:', err));
    }
  }, [authLaadt, isIngelogd]);

  if (!fontsGeladen || authLaadt) {
    return <LoadingSpinner mode="fullscreen" />;
  }

  return (
    <SafeAreaProvider>
      <ReduxProvider store={store}>
        <PersistGate persistor={persistor} loading={null}>
          <NavigationContainer>
            {isIngelogd ? <MainTabNavigator /> : <AuthStackNavigator />}
          </NavigationContainer>
        </PersistGate>
      </ReduxProvider>
    </SafeAreaProvider>
  );
};

export default Root;