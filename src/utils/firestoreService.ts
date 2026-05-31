import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  setDoc,
  query,
  where,
  serverTimestamp,
  Timestamp,
  writeBatch,
} from 'firebase/firestore';
import { db, COLLECTIES } from '../config/firebase';
import { LiterairPunt, GebruikerProfiel, Bezoek } from '../types';
import { LITERAIRE_PUNTEN_SEED } from './seedData';

export const seedPuntenIfEmpty = async (): Promise<void> => {
  try {
    console.log('[SEED] Starting seed check...');
    const snap = await getDocs(collection(db, COLLECTIES.PUNTEN));
    console.log('[SEED] Query result:', snap.docs.length, 'documents found');

    if (!snap.empty) {
      console.log('[SEED] Collection NOT empty, skipping seed');
      return;
    }

    console.log('[SEED] Collection IS empty, seeding', LITERAIRE_PUNTEN_SEED.length, 'points');
    const batch = writeBatch(db);

    LITERAIRE_PUNTEN_SEED.forEach((punt) => {
      const ref = doc(db, COLLECTIES.PUNTEN, punt.id);
      batch.set(ref, punt);
      console.log('[SEED] Added', punt.naam, 'to batch');
    });

    console.log('[SEED] Committing batch...');
    await batch.commit();
    console.log('[SEED] SUCCESS: 10 points seeded to Firestore');
  } catch (error) {
    console.error('[SEED] ERROR during seeding:', error);
    throw error;
  }
};

export const verifySeededDataUnique = async (): Promise<number> => {
  try {
    const snap = await getDocs(collection(db, COLLECTIES.PUNTEN));
    const uniqueIds = new Set(snap.docs.map((d) => d.id));
    const totalDocs = snap.docs.length;
    const duplicates = totalDocs - uniqueIds.size;

    if (duplicates > 0) {
      console.warn(`[VERIFY] Found ${duplicates} duplicate entries out of ${totalDocs} total`);
    } else {
      console.log(`[VERIFY] All ${totalDocs} entries are unique`);
    }

    return duplicates;
  } catch (error) {
    console.error('[VERIFY] Error checking for duplicates:', error);
    return -1;
  }
};

export const getAllePunten = async (): Promise<LiterairPunt[]> => {
  try {
    const snap = await getDocs(collection(db, COLLECTIES.PUNTEN));
    return snap.docs.map((d) => ({ id: d.id, ...d.data() } as LiterairPunt));
  } catch (error) {
    console.error('Fout bij laden punten:', error);
    throw error;
  }
};

export const getPunt = async (id: string): Promise<LiterairPunt | null> => {
  try {
    const snap = await getDoc(doc(db, COLLECTIES.PUNTEN, id));
    if (!snap.exists()) return null;
    return { id: snap.id, ...snap.data() } as LiterairPunt;
  } catch (error) {
    console.error(`Fout bij laden punt ${id}:`, error);
    throw error;
  }
};

export const upsertGebruiker = async (profiel: GebruikerProfiel): Promise<void> => {
  try {
    await setDoc(
      doc(db, COLLECTIES.GEBRUIKERS, profiel.uid),
      { ...profiel, aangemeldOp: serverTimestamp() },
      { merge: true },
    );
  } catch (error) {
    console.error('Fout bij opslaan gebruiker:', error);
    throw error;
  }
};

export const getGebruiker = async (uid: string): Promise<GebruikerProfiel | null> => {
  try {
    const snap = await getDoc(doc(db, COLLECTIES.GEBRUIKERS, uid));
    if (!snap.exists()) return null;
    return snap.data() as GebruikerProfiel;
  } catch (error) {
    console.error(`Fout bij laden gebruiker ${uid}:`, error);
    throw error;
  }
};

export const voegBezoekToe = async (
  gebruikerId: string,
  puntId: string,
  fotoUrl?: string,
): Promise<string> => {
  try {
    const ref = await addDoc(collection(db, COLLECTIES.BEZOEKEN), {
      gebruikerId,
      puntId,
      timestamp: serverTimestamp(),
      ...(fotoUrl ? { fotoUrl } : {}),
    });
    return ref.id;
  } catch (error) {
    console.error('Fout bij opslaan bezoek:', error);
    throw error;
  }
};

export const getBezoeken = async (gebruikerId: string): Promise<Bezoek[]> => {
  try {
    const q = query(
      collection(db, COLLECTIES.BEZOEKEN),
      where('gebruikerId', '==', gebruikerId),
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        gebruikerId: data.gebruikerId,
        puntId: data.puntId,
        timestamp:
          data.timestamp instanceof Timestamp
            ? data.timestamp.toDate().toISOString()
            : data.timestamp,
        fotoUrl: data.fotoUrl,
      } as Bezoek;
    });
  } catch (error) {
    console.error('Fout bij laden bezoeken:', error);
    throw error;
  }
};
