import React, { useEffect, useState } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Switch,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  Modal,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Formik } from 'formik';
import * as Yup from 'yup';
import {
  signOut,
  updatePassword,
  updateProfile,
  EmailAuthProvider,
  reauthenticateWithCredential,
} from 'firebase/auth';
import { auth } from '../config/firebase';
import { upsertGebruiker } from '../utils/firestoreService';
import { useAppDispatch, useAppSelector } from '../hooks/reduxHooks';
import { toggleThema } from '../store/thema/slice';
import BasicText from '../components/BasicText';
import BasicButton from '../components/BasicButton';
import BasicInput from '../components/BasicInput';
import { COLORS } from '../constants/colors';
import { SPACING, FONT_SIZE, BORDER_RADIUS, SHADOW } from '../constants/spacing';

// ============================================================
//  Validatie schema's
// ============================================================
const naamSchema = Yup.object({
  naam: Yup.string()
    .min(2, 'Naam moet minstens 2 tekens zijn')
    .required('Naam is verplicht'),
});

const wachtwoordSchema = Yup.object({
  huidigWachtwoord: Yup.string().required('Huidig wachtwoord is verplicht'),
  nieuwWachtwoord: Yup.string()
    .min(6, 'Wachtwoord moet minstens 6 tekens zijn')
    .required('Nieuw wachtwoord is verplicht'),
  bevestigWachtwoord: Yup.string()
    .oneOf([Yup.ref('nieuwWachtwoord')], 'Wachtwoorden komen niet overeen')
    .required('Bevestig je wachtwoord'),
});

const ProfielScreen = () => {
  const dispatch = useAppDispatch();
  const isDonker = useAppSelector((state) => state.thema.isDonker);

  const [gebruikerNaam, setGebruikerNaam] = useState('');
  const [gebruikerEmail, setGebruikerEmail] = useState('');
  const [toonNaamModal, setToonNaamModal] = useState(false);
  const [toonWachtwoordModal, setToonWachtwoordModal] = useState(false);
  const [logoutLaadt, setLogoutLaadt] = useState(false);

  // Dynamische kleuren op basis van thema
  const kleuren = isDonker ? donkerKleuren : lichtKleuren;

  useEffect(() => {
    // Laad huidige gebruikersdata uit Firebase Auth
    if (auth.currentUser) {
      setGebruikerNaam(auth.currentUser.displayName || 'Onbekend');
      setGebruikerEmail(auth.currentUser.email || '');
    }
  }, []);

  // ── Naam wijzigen ──────────────────────────────────────────
  const wijzigNaam = async (naam: string) => {
    try {
      if (!auth.currentUser) return;
      await updateProfile(auth.currentUser, { displayName: naam });
      await upsertGebruiker({
        uid: auth.currentUser.uid,
        naam,
        email: auth.currentUser.email || '',
        aangemeldOp: new Date().toISOString(),
      });
      setGebruikerNaam(naam);
      setToonNaamModal(false);
      Alert.alert('✅ Gelukt', 'Je naam is bijgewerkt.');
    } catch (error) {
      console.error('Fout bij wijzigen naam:', error);
      Alert.alert('❌ Fout', 'Kon naam niet wijzigen. Probeer opnieuw.');
    }
  };

  // ── Wachtwoord wijzigen ────────────────────────────────────
  const wijzigWachtwoord = async (
    huidigWachtwoord: string,
    nieuwWachtwoord: string,
  ) => {
    try {
      if (!auth.currentUser?.email) return;
      const credential = EmailAuthProvider.credential(
        auth.currentUser.email,
        huidigWachtwoord,
      );
      await reauthenticateWithCredential(auth.currentUser, credential);
      await updatePassword(auth.currentUser, nieuwWachtwoord);
      setToonWachtwoordModal(false);
      Alert.alert('✅ Gelukt', 'Je wachtwoord is gewijzigd.');
    } catch (error) {
      console.error('Fout bij wijzigen wachtwoord:', error);
      Alert.alert('❌ Fout', 'Kon wachtwoord niet wijzigen. Controleer je huidig wachtwoord.');
    }
  };

  // ── Uitloggen ──────────────────────────────────────────────
  const handleLogout = async () => {
    Alert.alert('Uitloggen', 'Ben je zeker dat je wil uitloggen?', [
      { text: 'Annuleren', style: 'cancel' },
      {
        text: 'Uitloggen',
        style: 'destructive',
        onPress: async () => {
          try {
            setLogoutLaadt(true);
            await signOut(auth);
          } catch (error) {
            console.error('Fout bij uitloggen:', error);
            Alert.alert('❌ Fout', 'Kon niet uitloggen. Probeer opnieuw.');
          } finally {
            setLogoutLaadt(false);
          }
        },
      },
    ]);
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: kleuren.bg }]}
      contentContainerStyle={styles.content}
    >
      {/* ── PROFIEL SECTIE ── */}
      <BasicText style={[styles.sectieHeader, { color: kleuren.subtekst }]}>
        👤 Profiel
      </BasicText>

      <View style={[styles.card, { backgroundColor: kleuren.card }]}>
        {/* Avatar */}
        <View style={styles.avatarRij}>
          <View style={styles.avatar}>
            <BasicText style={styles.avatarLetter}>
              {gebruikerNaam.charAt(0).toUpperCase()}
            </BasicText>
          </View>
          <View style={styles.avatarInfo}>
            <BasicText style={[styles.gebruikerNaam, { color: kleuren.tekst }]}>
              {gebruikerNaam}
            </BasicText>
            <BasicText style={[styles.gebruikerEmail, { color: kleuren.subtekst }]}>
              {gebruikerEmail}
            </BasicText>
          </View>
        </View>

        {/* Naam wijzigen */}
        <TouchableOpacity
          style={[styles.rij, { borderTopColor: kleuren.border }]}
          onPress={() => setToonNaamModal(true)}
        >
          <BasicText style={[styles.rijLabel, { color: kleuren.tekst }]}>
            ✏️ Naam wijzigen
          </BasicText>
          <BasicText style={[styles.rijPijl, { color: kleuren.subtekst }]}>›</BasicText>
        </TouchableOpacity>

        {/* Wachtwoord wijzigen */}
        <TouchableOpacity
          style={[styles.rij, { borderTopColor: kleuren.border }]}
          onPress={() => setToonWachtwoordModal(true)}
        >
          <BasicText style={[styles.rijLabel, { color: kleuren.tekst }]}>
            🔒 Wachtwoord wijzigen
          </BasicText>
          <BasicText style={[styles.rijPijl, { color: kleuren.subtekst }]}>›</BasicText>
        </TouchableOpacity>
      </View>

      {/* ── WEERGAVE SECTIE ── */}
      <BasicText style={[styles.sectieHeader, { color: kleuren.subtekst }]}>
        🎨 Weergave
      </BasicText>

      <View style={[styles.card, { backgroundColor: kleuren.card }]}>
        <View style={styles.rij}>
          <View style={styles.rijLinks}>
            <BasicText style={[styles.rijLabel, { color: kleuren.tekst }]}>
              {isDonker ? '🌙 Donker thema' : '☀️ Licht thema'}
            </BasicText>
            <BasicText style={[styles.rijSub, { color: kleuren.subtekst }]}>
              {isDonker ? 'Schakel over naar licht' : 'Schakel over naar donker'}
            </BasicText>
          </View>
          <Switch
            value={isDonker}
            onValueChange={() => dispatch(toggleThema())}
            trackColor={{ false: COLORS.BORDER, true: COLORS.PRIMARY_GOLD }}
            thumbColor={isDonker ? COLORS.PRIMARY_DARK : '#f4f3f4'}
          />
        </View>
      </View>

      {/* ── ACCOUNT SECTIE ── */}
      <BasicText style={[styles.sectieHeader, { color: kleuren.subtekst }]}>
        ⚙️ Account
      </BasicText>

      <View style={[styles.card, { backgroundColor: kleuren.card }]}>
        <BasicText style={[styles.infoTekst, { color: kleuren.subtekst }]}>
          Je voortgang en favorieten worden automatisch opgeslagen en gesynchroniseerd.
        </BasicText>
      </View>

      {/* Uitloggen */}
      <BasicButton
        label={logoutLaadt ? 'Bezig met uitloggen...' : '🚪 Uitloggen'}
        variant="gevaar"
        onPress={handleLogout}
        disabled={logoutLaadt}
        style={styles.logoutKnop}
      />

      {/* ── NAAM MODAL ── */}
      <Modal
        visible={toonNaamModal}
        animationType="slide"
        transparent
        onRequestClose={() => setToonNaamModal(false)}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.modalOverlay}
        >
          <View style={[styles.modalContainer, { backgroundColor: kleuren.card }]}>
            <BasicText style={[styles.modalTitel, { color: kleuren.tekst }]}>
              ✏️ Naam wijzigen
            </BasicText>
            <Formik
              initialValues={{ naam: gebruikerNaam }}
              validationSchema={naamSchema}
              onSubmit={(values) => wijzigNaam(values.naam)}
            >
              {({ handleChange, handleBlur, handleSubmit, values, errors, touched, isSubmitting }) => (
                <View>
                  <BasicInput
                    label="Nieuwe naam"
                    value={values.naam}
                    onChangeText={handleChange('naam')}
                    onBlur={handleBlur('naam')}
                    error={touched.naam && errors.naam ? errors.naam : undefined}
                    autoFocus
                  />
                  <View style={styles.modalKnoppen}>
                    <BasicButton
                      label="Annuleren"
                      variant="secundair"
                      onPress={() => setToonNaamModal(false)}
                      style={styles.modalKnop}
                    />
                    <BasicButton
                      label={isSubmitting ? 'Opslaan...' : 'Opslaan'}
                      variant="primair"
                      onPress={() => handleSubmit()}
                      disabled={isSubmitting}
                      style={styles.modalKnop}
                    />
                  </View>
                </View>
              )}
            </Formik>
          </View>
        </KeyboardAvoidingView>
      </Modal>

      {/* ── WACHTWOORD MODAL ── */}
      <Modal
        visible={toonWachtwoordModal}
        animationType="slide"
        transparent
        onRequestClose={() => setToonWachtwoordModal(false)}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.modalOverlay}
        >
          <View style={[styles.modalContainer, { backgroundColor: kleuren.card }]}>
            <BasicText style={[styles.modalTitel, { color: kleuren.tekst }]}>
              🔒 Wachtwoord wijzigen
            </BasicText>
            <Formik
              initialValues={{
                huidigWachtwoord: '',
                nieuwWachtwoord: '',
                bevestigWachtwoord: '',
              }}
              validationSchema={wachtwoordSchema}
              onSubmit={(values) =>
                wijzigWachtwoord(values.huidigWachtwoord, values.nieuwWachtwoord)
              }
            >
              {({ handleChange, handleBlur, handleSubmit, values, errors, touched, isSubmitting }) => (
                <View>
                  <BasicInput
                    label="Huidig wachtwoord"
                    value={values.huidigWachtwoord}
                    onChangeText={handleChange('huidigWachtwoord')}
                    onBlur={handleBlur('huidigWachtwoord')}
                    error={touched.huidigWachtwoord && errors.huidigWachtwoord ? errors.huidigWachtwoord : undefined}
                    secureTextEntry
                    autoFocus
                  />
                  <BasicInput
                    label="Nieuw wachtwoord"
                    value={values.nieuwWachtwoord}
                    onChangeText={handleChange('nieuwWachtwoord')}
                    onBlur={handleBlur('nieuwWachtwoord')}
                    error={touched.nieuwWachtwoord && errors.nieuwWachtwoord ? errors.nieuwWachtwoord : undefined}
                    secureTextEntry
                  />
                  <BasicInput
                    label="Bevestig nieuw wachtwoord"
                    value={values.bevestigWachtwoord}
                    onChangeText={handleChange('bevestigWachtwoord')}
                    onBlur={handleBlur('bevestigWachtwoord')}
                    error={touched.bevestigWachtwoord && errors.bevestigWachtwoord ? errors.bevestigWachtwoord : undefined}
                    secureTextEntry
                  />
                  <View style={styles.modalKnoppen}>
                    <BasicButton
                      label="Annuleren"
                      variant="secundair"
                      onPress={() => setToonWachtwoordModal(false)}
                      style={styles.modalKnop}
                    />
                    <BasicButton
                      label={isSubmitting ? 'Opslaan...' : 'Wijzigen'}
                      variant="primair"
                      onPress={() => handleSubmit()}
                      disabled={isSubmitting}
                      style={styles.modalKnop}
                    />
                  </View>
                </View>
              )}
            </Formik>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </ScrollView>
  );
};

export default ProfielScreen;

// ============================================================
//  Thema kleuren
// ============================================================
const lichtKleuren = {
  bg: COLORS.BG_PRIMARY,
  card: '#ffffff',
  tekst: COLORS.TEXT_PRIMARY,
  subtekst: COLORS.TEXT_SECONDARY,
  border: COLORS.BORDER,
};

const donkerKleuren = {
  bg: '#0f0f1a',
  card: '#1a1a2e',
  tekst: '#e8d5b7',
  subtekst: '#9e9e9e',
  border: '#2a2a4e',
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: {
    padding: SPACING.lg,
    paddingBottom: SPACING.xxxl,
  },
  sectieHeader: {
    fontSize: FONT_SIZE.sm,
    fontFamily: 'Lora_600SemiBold',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginTop: SPACING.lg,
    marginBottom: SPACING.sm,
    marginLeft: SPACING.sm,
  },
  card: {
    borderRadius: BORDER_RADIUS.lg,
    marginBottom: SPACING.sm,
    overflow: 'hidden',
    ...SHADOW.medium,
  },
  avatarRij: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.lg,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: COLORS.PRIMARY_GOLD,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.md,
  },
  avatarLetter: {
    fontSize: FONT_SIZE.xl,
    fontFamily: 'Lora_600SemiBold',
    color: COLORS.PRIMARY_DARK,
  },
  avatarInfo: { flex: 1 },
  gebruikerNaam: {
    fontSize: FONT_SIZE.base,
    fontFamily: 'Lora_600SemiBold',
    marginBottom: 2,
  },
  gebruikerEmail: {
    fontSize: FONT_SIZE.sm,
  },
  rij: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    borderTopWidth: 1,
  },
  rijLinks: { flex: 1 },
  rijLabel: {
    fontSize: FONT_SIZE.body,
    fontFamily: 'Lora_400Regular',
  },
  rijSub: {
    fontSize: FONT_SIZE.sm,
    marginTop: 2,
  },
  rijPijl: {
    fontSize: 22,
    marginLeft: SPACING.sm,
  },
  infoTekst: {
    fontSize: FONT_SIZE.sm,
    padding: SPACING.lg,
    lineHeight: 20,
  },
  logoutKnop: {
    marginTop: SPACING.xl,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    borderTopLeftRadius: BORDER_RADIUS.xl,
    borderTopRightRadius: BORDER_RADIUS.xl,
    padding: SPACING.xl,
    paddingBottom: SPACING.xxxl,
  },
  modalTitel: {
    fontSize: FONT_SIZE.lg,
    fontFamily: 'Lora_600SemiBold',
    marginBottom: SPACING.lg,
  },
  modalKnoppen: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginTop: SPACING.sm,
  },
  modalKnop: {
    flex: 1,
  },
});