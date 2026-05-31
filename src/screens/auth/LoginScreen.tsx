import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Switch,
} from 'react-native';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { signInWithEmailAndPassword, signOut } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import { auth } from '../../config/firebase';
import BasicText from '../../components/BasicText';
import BasicButton from '../../components/BasicButton';
import BasicInput from '../../components/BasicInput';
import { AuthNavProps } from '../../navigators/types';
import { COLORS } from '../../constants/colors';
import { SPACING, FONT_SIZE } from '../../constants/spacing';

// AsyncStorage sleutel voor "aangemeld blijven" voorkeur
const AANGEMELD_BLIJVEN_KEY = 'aangemeld_blijven';

const validatieSchema = Yup.object().shape({
  email: Yup.string()
    .email('Ongeldig e-mailadres')
    .required('E-mail is verplicht'),
  wachtwoord: Yup.string()
    .min(6, 'Minimum 6 karakters')
    .required('Wachtwoord is verplicht'),
});

const LoginScreen: React.FC = () => {
  const navigation = useNavigation<AuthNavProps<'Login'>['navigation']>();

  // Standaard NIET aangevinkt — gebruiker moet bewust kiezen
  const [aangemeldBlijven, setAangemeldBlijven] = useState(false);

  const { handleChange, handleBlur, handleSubmit, values, errors, isSubmitting } =
    useFormik({
      initialValues: {
        email: '',
        wachtwoord: '',
      },
      validationSchema: validatieSchema,
      onSubmit: async (vals, { setErrors }) => {
        try {
          await signInWithEmailAndPassword(auth, vals.email, vals.wachtwoord);

          // Sla voorkeur op in AsyncStorage
          await AsyncStorage.setItem(
            AANGEMELD_BLIJVEN_KEY,
            aangemeldBlijven ? 'true' : 'false',
          );
        } catch (error) {
          const errorMessage =
            error instanceof Error
              ? error.message
              : 'Onjuist e-mailadres of wachtwoord.';
          setErrors({ wachtwoord: errorMessage });
          Alert.alert('Login fout', errorMessage);
        }
      },
    });

  return (
    <View style={styles.container}>
      <BasicText style={styles.titel}>Welkom terug</BasicText>
      <BasicText style={styles.ondertitel}>Literaire Route Gent</BasicText>

      <BasicInput
        placeholder="E-mailadres"
        autoCapitalize="none"
        autoCorrect={false}
        keyboardType="email-address"
        value={values.email}
        onChangeText={handleChange('email')}
        onBlur={handleBlur('email')}
        error={errors.email}
      />

      <BasicInput
        placeholder="Wachtwoord"
        secureTextEntry
        autoCapitalize="none"
        value={values.wachtwoord}
        onChangeText={handleChange('wachtwoord')}
        onBlur={handleBlur('wachtwoord')}
        error={errors.wachtwoord}
      />

      {/* Aangemeld blijven toggle */}
      <TouchableOpacity
        style={styles.checkboxRij}
        onPress={() => setAangemeldBlijven((v) => !v)}
        activeOpacity={0.7}
      >
        <View style={[styles.checkbox, aangemeldBlijven && styles.checkboxActief]}>
          {aangemeldBlijven && (
            <BasicText style={styles.checkmark}>✓</BasicText>
          )}
        </View>
        <BasicText style={styles.checkboxLabel}>Aangemeld blijven</BasicText>
      </TouchableOpacity>

      <BasicButton
        label={isSubmitting ? 'Aanmelden...' : 'Aanmelden'}
        onPress={() => handleSubmit()}
        disabled={isSubmitting}
        style={styles.knop}
      />

      <TouchableOpacity onPress={() => navigation.replace('Register')}>
        <BasicText style={styles.link}>
          Nog geen account? Registreer hier.
        </BasicText>
      </TouchableOpacity>
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: SPACING.xl,
    backgroundColor: COLORS.BG_PRIMARY,
  },
  titel: {
    fontSize: FONT_SIZE.xxl,
    color: COLORS.TEXT_PRIMARY,
    marginBottom: SPACING.sm,
    fontFamily: 'Lora_600SemiBold',
  },
  ondertitel: {
    fontSize: FONT_SIZE.body,
    color: COLORS.TEXT_SECONDARY,
    marginBottom: SPACING.xxl,
  },
  checkboxRij: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.md,
    marginBottom: SPACING.sm,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: COLORS.PRIMARY_GOLD,
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.sm,
  },
  checkboxActief: {
    backgroundColor: COLORS.PRIMARY_GOLD,
  },
  checkmark: {
    color: COLORS.PRIMARY_DARK,
    fontSize: 14,
    fontFamily: 'Lora_600SemiBold',
  },
  checkboxLabel: {
    fontSize: FONT_SIZE.body,
    color: COLORS.TEXT_PRIMARY,
    fontFamily: 'Lora_400Regular',
  },
  knop: {
    marginTop: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  link: {
    textAlign: 'center',
    color: COLORS.TEXT_PRIMARY,
    fontSize: FONT_SIZE.sm,
    textDecorationLine: 'underline',
  },
});