import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {useTheme} from '@shared/theme';
import type {AccountStackParamList} from './types';
import ProfileScreen from '@features/profile/screens/ProfileScreen';
import AddressesScreen from '@features/profile/screens/AddressesScreen';
import WalletScreen from '@features/wallet/screens/WalletScreen';
import NotificationsScreen from '@features/notifications/screens/NotificationsScreen';
import SettingsScreen from '@features/settings/screens/SettingsScreen';
import WishlistScreen from '@features/wishlist/screens/WishlistScreen';

const Stack = createNativeStackNavigator<AccountStackParamList>();

export default function AccountStack() {
  const {theme} = useTheme();

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: {backgroundColor: theme.colors.background},
      }}>
      <Stack.Screen name="Profile" component={ProfileScreen} />
      <Stack.Screen name="Addresses" component={AddressesScreen} />
      <Stack.Screen name="Wallet" component={WalletScreen} />
      <Stack.Screen name="Notifications" component={NotificationsScreen} />
      <Stack.Screen name="Settings" component={SettingsScreen} />
      <Stack.Screen name="Wishlist" component={WishlistScreen} />
    </Stack.Navigator>
  );
}
