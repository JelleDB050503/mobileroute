import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: "AIzaSyBMzuMKaQcJ68CFpH-r683AzJE4J_A1bng",
  authDomain: "mobile-934c9.firebaseapp.com",
  projectId: "mobile-934c9",
  storageBucket: "mobile-934c9.appspot.com",
  messagingSenderId: "1032419060017",
  appId: "1:1032419060017:web:774835a303adf72f582810",
  measurementId: "G-JM8BL9JC2D",
};

export const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

export const db = getFirestore(app);

export const COLLECTIES = {
  PUNTEN: 'literairePunten',
  GEBRUIKERS: 'gebruikers',
  BEZOEKEN: 'bezoeken',
} as const;