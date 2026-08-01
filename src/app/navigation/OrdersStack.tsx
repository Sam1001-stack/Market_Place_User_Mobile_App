import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {useTheme} from '@shared/theme';
import type {OrdersStackParamList} from './types';
import OrderHistoryScreen from '@features/orders/screens/OrderHistoryScreen';
import OrderDetailsScreen from '@features/orders/screens/OrderDetailsScreen';
import TrackingScreen from '@features/orders/screens/TrackingScreen';

const Stack = createNativeStackNavigator<OrdersStackParamList>();

export default function OrdersStack() {
  const {theme} = useTheme();

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: {backgroundColor: theme.colors.background},
      }}>
      <Stack.Screen name="OrderHistory" component={OrderHistoryScreen} />
      <Stack.Screen name="OrderDetails" component={OrderDetailsScreen} />
      <Stack.Screen name="Tracking" component={TrackingScreen} />
    </Stack.Navigator>
  );
}
