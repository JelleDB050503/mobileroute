import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../types';
import LoginScreen    from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';

const AuthStack = createNativeStackNavigator<AuthStackParamList>();

const AuthStackNavigator = () => (
  <AuthStack.Navigator
    screenOptions={{
      headerStyle: { backgroundColor: '#1a1a2e' },
      headerTintColor: '#e8d5b7',
      headerTitleStyle: { fontFamily: 'Lora_600SemiBold' },
      headerBackTitle: 'Terug',
    }}
  >
    <AuthStack.Screen
      name="Login"
      component={LoginScreen}
      options={{ title: 'Aanmelden' }}
    />
    <AuthStack.Screen
      name="Register"
      component={RegisterScreen}
      options={{ title: 'Registreren' }}
    />
  </AuthStack.Navigator>
);

export default AuthStackNavigator;
