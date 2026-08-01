import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {useTheme} from '@shared/theme';
import type {HomeStackParamList} from './types';
import HomeScreen from '@features/home/screens/HomeScreen';
import ProductListScreen from '@features/products/screens/ProductListScreen';
import ProductDetailsScreen from '@features/products/screens/ProductDetailsScreen';
import VendorStoreScreen from '@features/products/screens/VendorStoreScreen';
import SearchScreen from '@features/search/screens/SearchScreen';

const Stack = createNativeStackNavigator<HomeStackParamList>();

export default function HomeStack() {
  const {theme} = useTheme();

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: {backgroundColor: theme.colors.background},
      }}>
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="ProductList" component={ProductListScreen} />
      <Stack.Screen name="ProductDetails" component={ProductDetailsScreen} />
      <Stack.Screen name="VendorStore" component={VendorStoreScreen} />
      <Stack.Screen name="Search" component={SearchScreen} />
    </Stack.Navigator>
  );
}
