import React from 'react';
import { View, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { useNavigation } from '@react-navigation/native';
import { auth } from '../../config/firebase';
import { upsertGebruiker } from '../../utils/firestoreService';
import BasicText from '../../components/BasicText';
import BasicButton from '../../components/BasicButton';
import BasicInput from '../../components/BasicInput';
import { AuthNavProps } from '../../navigators/types';
import { COLORS } from '../../constants/colors';
import { SPACING, FONT_SIZE } from '../../constants/spacing';

const validatieSchema = Yup.object().shape({
  naam: Yup.string()
    .min(2, 'Minimum 2 karakters')
    .required('Naam is verplicht'),
  email: Yup.string()
    .email('Ongeldig e-mailadres')
    .required('E-mail is verplicht'),
  wachtwoord: Yup.string()
    .min(6, 'Minimum 6 karakters')
    .required('Wachtwoord is verplicht'),
  wachtwoordBevestiging: Yup.string()
    .oneOf([Yup.ref('wachtwoord')], 'Wachtwoorden moeten gelijk zijn')
    .required('Bevestiging is verplicht'),
});

const RegisterScreen: React.FC = () => {
  const navigation = useNavigation<AuthNavProps<'Register'>['navigation']>();

  const { handleChange, handleBlur, handleSubmit, values, errors, isSubmitting } =
    useFormik({
      initialValues: {
        naam: '',
        email: '',
        wachtwoord: '',
        wachtwoordBevestiging: '',
      },
      validationSchema: validatieSchema,
      onSubmit: async (vals, { setErrors }) => {
        try {
          const userCredential = await createUserWithEmailAndPassword(
            auth,
            vals.email,
            vals.wachtwoord
          );

          await upsertGebruiker({
            uid: userCredential.user.uid,
            naam: vals.naam,
            email: vals.email,
            aangemeldOp: new Date().toISOString(),
          });

          Alert.alert('Succes!', 'Account aangemaakt. Log nu in.');
          navigation.replace('Login');
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : 'Registratie fout.';
          setErrors({ email: errorMessage });
          Alert.alert('Registratie fout', errorMessage);
        }
      },
    });

  return (
    <View style={styles.container}>
      <BasicText style={styles.titel}>Maak account aan</BasicText>
      <BasicText style={styles.ondertitel}>Literaire Route Gent</BasicText>

      <BasicInput
        placeholder="Je naam"
        value={values.naam}
        onChangeText={handleChange('naam')}
        onBlur={handleBlur('naam')}
        error={errors.naam}
      />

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
        placeholder="Wachtwoord (min 6 tekens)"
        secureTextEntry
        autoCapitalize="none"
        value={values.wachtwoord}
        onChangeText={handleChange('wachtwoord')}
        onBlur={handleBlur('wachtwoord')}
        error={errors.wachtwoord}
      />

      <BasicInput
        placeholder="Bevestig wachtwoord"
        secureTextEntry
        autoCapitalize="none"
        value={values.wachtwoordBevestiging}
        onChangeText={handleChange('wachtwoordBevestiging')}
        onBlur={handleBlur('wachtwoordBevestiging')}
        error={errors.wachtwoordBevestiging}
      />

      <BasicButton
        label={isSubmitting ? 'Registreren...' : 'Registreren'}
        onPress={() => handleSubmit()}
        disabled={isSubmitting}
        style={styles.knop}
      />

      <TouchableOpacity onPress={() => navigation.replace('Login')}>
        <BasicText style={styles.link}>Al een account? Log in.</BasicText>
      </TouchableOpacity>
    </View>
  );
};

export default RegisterScreen;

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