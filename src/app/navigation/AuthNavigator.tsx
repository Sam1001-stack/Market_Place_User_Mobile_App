import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import type {AuthStackParamList} from './types';
import SplashScreen from '@features/authentication/screens/SplashScreen';
import LoginScreen from '@features/authentication/screens/LoginScreen';
import RegisterScreen from '@features/authentication/screens/RegisterScreen';
import OtpScreen from '@features/authentication/screens/OtpScreen';
import ForgotPasswordScreen from '@features/authentication/screens/ForgotPasswordScreen';

const Stack = createNativeStackNavigator<AuthStackParamList>();

export default function AuthNavigator() {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
      <Stack.Screen name="OTP" component={OtpScreen} />
      <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
    </Stack.Navigator>
  );
}
