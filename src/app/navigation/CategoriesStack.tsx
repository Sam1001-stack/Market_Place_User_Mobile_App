import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {useTheme} from '@shared/theme';
import type {CategoriesStackParamList} from './types';
import CategoriesScreen from '@features/categories/screens/CategoriesScreen';
import ProductListScreen from '@features/products/screens/ProductListScreen';
import ProductDetailsScreen from '@features/products/screens/ProductDetailsScreen';

const Stack = createNativeStackNavigator<CategoriesStackParamList>();

export default function CategoriesStack() {
  const {theme} = useTheme();

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: {backgroundColor: theme.colors.background},
      }}>
      <Stack.Screen name="Categories" component={CategoriesScreen} />
      <Stack.Screen name="ProductList" component={ProductListScreen} />
      <Stack.Screen name="ProductDetails" component={ProductDetailsScreen} />
    </Stack.Navigator>
  );
}
