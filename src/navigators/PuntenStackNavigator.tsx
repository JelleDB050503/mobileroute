import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { PuntenStackParamList } from '../types';
import PuntenListScreen  from '../screens/PuntenListScreen';
import PuntDetailScreen  from '../screens/PuntDetailScreen';
import RouteScreen       from '../screens/RouteScreen';
import CameraScreen      from '../screens/CameraScreen';

const PuntenStack = createNativeStackNavigator<PuntenStackParamList>();

const PuntenStackNavigator = () => (
  <PuntenStack.Navigator
    screenOptions={{
      headerStyle: { backgroundColor: '#1a1a2e' },
      headerTintColor: '#e8d5b7',
      headerTitleStyle: { fontFamily: 'Lora_600SemiBold' },
      headerBackTitle: 'Terug',
    }}
  >
    <PuntenStack.Screen
      name="PuntenLijst"
      component={PuntenListScreen}
      options={{ title: 'Literaire punten' }}
    />
    <PuntenStack.Screen
      name="PuntDetail"
      component={PuntDetailScreen}
      options={{ title: 'Detail' }}
    />
    <PuntenStack.Screen
      name="Route"
      component={RouteScreen}
      options={{ title: 'Route' }}
    />
    <PuntenStack.Screen
      name="Camera"
      component={CameraScreen}
      options={{ title: 'Foto nemen' }}
    />
  </PuntenStack.Navigator>
);

export default PuntenStackNavigator;
