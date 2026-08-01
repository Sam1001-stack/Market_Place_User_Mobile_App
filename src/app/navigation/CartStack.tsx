import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {useTheme} from '@shared/theme';
import type {CartStackParamList} from './types';
import CartScreen from '@features/cart/screens/CartScreen';
import CheckoutScreen from '@features/checkout/screens/CheckoutScreen';
import PaymentScreen from '@features/checkout/screens/PaymentScreen';
import OrderConfirmationScreen from '@features/checkout/screens/OrderConfirmationScreen';

const Stack = createNativeStackNavigator<CartStackParamList>();

export default function CartStack() {
  const {theme} = useTheme();

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: {backgroundColor: theme.colors.background},
      }}>
      <Stack.Screen name="Cart" component={CartScreen} />
      <Stack.Screen name="Checkout" component={CheckoutScreen} />
      <Stack.Screen name="Payment" component={PaymentScreen} />
      <Stack.Screen name="OrderConfirmation" component={OrderConfirmationScreen} />
    </Stack.Navigator>
  );
}
