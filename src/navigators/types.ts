import {
  NativeStackNavigationProp,
  NativeStackScreenProps,
} from '@react-navigation/native-stack';
import { BottomTabNavigationProp, BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { DrawerNavigationProp, DrawerScreenProps } from '@react-navigation/drawer';
import { CompositeNavigationProp } from '@react-navigation/native';

import {
  AuthStackParamList,
  PuntenStackParamList,
  MainTabParamList,
  InstellingenDrawerParamList,
} from '../types';

// ---- Auth stack ----
export type AuthNavProps<T extends keyof AuthStackParamList> =
  NativeStackScreenProps<AuthStackParamList, T>;

// ---- Punten stack (genest in MainTab) ----
export type PuntenStackNavProps<T extends keyof PuntenStackParamList> = {
  navigation: CompositeNavigationProp<
    NativeStackNavigationProp<PuntenStackParamList, T>,
    BottomTabNavigationProp<MainTabParamList>
  >;
  route: NativeStackScreenProps<PuntenStackParamList, T>['route'];
};

// ---- Main tab ----
export type MainTabNavProps<T extends keyof MainTabParamList> =
  BottomTabScreenProps<MainTabParamList, T>;

// ---- Instellingen drawer ----
export type InstellingenDrawerNavProps<T extends keyof InstellingenDrawerParamList> =
  DrawerScreenProps<InstellingenDrawerParamList, T>;
