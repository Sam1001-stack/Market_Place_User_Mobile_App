import React, {useEffect, useRef} from 'react';
import {Animated, StyleSheet, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Feather';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {colors, typography, spacing} from '@shared/theme';
import type {AuthStackParamList} from '@app/navigation/types';

type Props = NativeStackScreenProps<AuthStackParamList, 'Splash'>;

export default function SplashScreen({navigation}: Props) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 900,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 900,
        useNativeDriver: true,
      }),
    ]).start();

    const timer = setTimeout(() => {
      navigation.replace('Login');
    }, 2200);

    return () => clearTimeout(timer);
  }, [navigation, opacity, translateY]);

  return (
    <LinearGradient
      colors={[colors.brand[900], colors.brand[800], colors.brand[600]]}
      start={{x: 0, y: 0}}
      end={{x: 1, y: 1}}
      style={styles.container}>
      <Animated.View
        style={[styles.content, {opacity, transform: [{translateY}]}]}>
        <View style={styles.logoCircle}>
          <Icon name="shopping-bag" size={36} color={colors.neutral[0]} />
        </View>
        <Animated.Text style={styles.title}>Vendora</Animated.Text>
        <Animated.Text style={styles.subtitle}>
          Your marketplace, curated
        </Animated.Text>
      </Animated.View>

      <Animated.Text style={[styles.footer, {opacity}]}>
        Shop from verified vendors
      </Animated.Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    alignItems: 'center',
  },
  logoCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xl,
  },
  title: {
    fontSize: typography.size['4xl'],
    fontWeight: typography.weight.extrabold,
    color: colors.neutral[0],
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.regular,
    color: 'rgba(255,255,255,0.7)',
    marginTop: spacing.sm,
  },
  footer: {
    position: 'absolute',
    bottom: 60,
    fontSize: typography.size.sm,
    color: 'rgba(255,255,255,0.45)',
  },
});
