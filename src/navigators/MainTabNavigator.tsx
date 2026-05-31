import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Feather } from '@expo/vector-icons';
import { MainTabParamList } from '../types';
import { useAppSelector } from '../hooks/reduxHooks';

import KaartScreen from '../screens/KaartScreen';
import FavorietenScreen from '../screens/FavorietenScreen';
import PuntenStackNavigator from './PuntenStackNavigator';
import ProfielScreen from '../screens/ProfielScreen'; // ← blijft ProfielScreen

const Tab = createBottomTabNavigator<MainTabParamList>();

const MainTabNavigator = () => {
  const aantalFavorieten = useAppSelector(
    (state) => state.favorieten.items.length,
  );

  // Donker thema ophalen voor tab bar kleuren
  const isDonker = useAppSelector((state) => state.thema.isDonker);

  const KLEUREN = {
    actief: '#c9a227',
    inactief: '#9e9e9e',
    tab_bg: isDonker ? '#0f0f1a' : '#1a1a2e',
    header_bg: isDonker ? '#0f0f1a' : '#1a1a2e',
    header_fg: '#e8d5b7',
  };

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarStyle: { backgroundColor: KLEUREN.tab_bg, borderTopColor: '#2a2a4e' },
        tabBarActiveTintColor: KLEUREN.actief,
        tabBarInactiveTintColor: KLEUREN.inactief,
        tabBarLabelStyle: { fontFamily: 'Lora_400Regular', fontSize: 11 },
        headerStyle: { backgroundColor: KLEUREN.header_bg },
        headerTintColor: KLEUREN.header_fg,
        headerTitleStyle: { fontFamily: 'Lora_600SemiBold' },
      }}
    >
      {/* Tab 1 – Kaart */}
      <Tab.Screen
        name="Kaart"
        component={KaartScreen}
        options={{
          title: 'Kaart',
          tabBarIcon: ({ color, size }) => (
            <Feather name="map" color={color} size={size} />
          ),
        }}
      />

      {/* Tab 2 – Punten lijst */}
      <Tab.Screen
        name="Punten"
        component={PuntenStackNavigator}
        options={{
          title: 'Punten',
          headerShown: false,
          tabBarIcon: ({ color, size }) => (
            <Feather name="book-open" color={color} size={size} />
          ),
        }}
      />

      {/* Tab 3 – Favorieten */}
      <Tab.Screen
        name="Favorieten"
        component={FavorietenScreen}
        options={{
          title: 'Favorieten',
          tabBarBadge: aantalFavorieten > 0 ? aantalFavorieten : undefined,
          tabBarIcon: ({ color, size }) => (
            <Feather name="heart" color={color} size={size} />
          ),
        }}
      />

      {/* Tab 4 – Instellingen */}
      <Tab.Screen
        name="Instellingen"
        component={ProfielScreen}
        options={{
          title: 'Instellingen',
          tabBarIcon: ({ color, size }) => (
            <Feather name="settings" color={color} size={size} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default MainTabNavigator;