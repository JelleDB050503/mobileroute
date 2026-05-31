import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { InstellingenDrawerParamList } from '../types';
import ProfielScreen    from '../screens/ProfielScreen';
import VoortgangScreen  from '../screens/VoortgangScreen';
import OverDeAppScreen  from '../screens/OverDeAppScreen';

const Drawer = createDrawerNavigator<InstellingenDrawerParamList>();

const InstellingenDrawerNavigator = () => (
  <Drawer.Navigator
    screenOptions={{
      headerStyle:      { backgroundColor: '#1a1a2e' },
      headerTintColor:  '#e8d5b7',
      headerTitleStyle: { fontFamily: 'Lora_600SemiBold' },
      drawerStyle:      { backgroundColor: '#16213e' },
      drawerLabelStyle: { color: '#e8d5b7', fontFamily: 'Lora_400Regular' },
      drawerActiveTintColor:   '#c9a227',
      drawerInactiveTintColor: '#e8d5b7',
    }}
  >
    <Drawer.Screen
      name="Profiel"
      component={ProfielScreen}
      options={{ title: 'Mijn profiel' }}
    />
    <Drawer.Screen
      name="Voortgang"
      component={VoortgangScreen}
      options={{ title: 'Mijn voortgang' }}
    />
    <Drawer.Screen
      name="OverDeApp"
      component={OverDeAppScreen}
      options={{ title: 'Over de app' }}
    />
  </Drawer.Navigator>
);

export default InstellingenDrawerNavigator;
