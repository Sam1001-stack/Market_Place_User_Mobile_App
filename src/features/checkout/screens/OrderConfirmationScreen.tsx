import React, {useEffect, useRef} from 'react';
import {Animated, StyleSheet, View} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {useTheme} from '@shared/theme';
import {colors, spacing, radii, typography, shadows} from '@shared/theme';
import {Text, Button} from '@shared/components';
import type {CartStackParamList} from '@app/navigation/types';

type Props = NativeStackScreenProps<CartStackParamList, 'OrderConfirmation'>;

export default function OrderConfirmationScreen({navigation, route}: Props) {
  const {theme} = useTheme();
  const insets = useSafeAreaInsets();
  const {orderNumber} = route.params;
  const scale = useRef(new Animated.Value(0)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.spring(scale, {
        toValue: 1,
        friction: 5,
        tension: 60,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start();
  }, [scale, opacity]);

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.background,
          paddingTop: insets.top,
          paddingBottom: insets.bottom || spacing['2xl'],
        },
      ]}>
      <View style={styles.content}>
        <Animated.View
          style={[
            styles.checkCircle,
            {transform: [{scale}]},
          ]}>
          <Icon name="check" size={40} color={colors.neutral[0]} />
        </Animated.View>

        <Animated.View style={{opacity, alignItems: 'center'}}>
          <Text style={[styles.title, {color: theme.colors.text}]}>
            Order Placed!
          </Text>
          <Text style={[styles.subtitle, {color: theme.colors.textSecondary}]}>
            Your order has been placed successfully
          </Text>

          <View
            style={[
              styles.orderCard,
              {backgroundColor: theme.colors.surface},
            ]}>
            <Text
              style={[
                styles.orderLabel,
                {color: theme.colors.textSecondary},
              ]}>
              Order Number
            </Text>
            <Text style={[styles.orderNumber, {color: theme.colors.text}]}>
              {orderNumber}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Icon name="truck" size={16} color={theme.colors.primary} />
            <Text style={[styles.infoText, {color: theme.colors.textSecondary}]}>
              You'll receive tracking updates via notifications
            </Text>
          </View>
        </Animated.View>
      </View>

      <Animated.View style={[styles.actions, {opacity}]}>
        <Button
          onPress={() =>
            navigation.getParent()?.getParent()?.navigate('OrdersTab', {
              screen: 'OrderHistory',
            })
          }
          style={[styles.viewOrderBtn, {borderColor: theme.colors.primary}]}>
          <Text style={[styles.viewOrderText, {color: theme.colors.primary}]}>
            View Orders
          </Text>
        </Button>
        <Button
          onPress={() =>
            navigation.getParent()?.getParent()?.navigate('HomeTab', {
              screen: 'Home',
            })
          }
          style={[styles.shopBtn, {backgroundColor: theme.colors.primary}]}>
          <Text style={styles.shopText}>Continue Shopping</Text>
        </Button>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1},
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },
  checkCircle: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: colors.semantic.success,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing['2xl'],
    ...shadows.md,
  },
  title: {
    fontSize: typography.size['2xl'],
    fontWeight: typography.weight.bold,
    marginBottom: spacing.sm,
  },
  subtitle: {
    fontSize: typography.size.md,
    textAlign: 'center',
    marginBottom: spacing['2xl'],
  },
  orderCard: {
    alignItems: 'center',
    padding: spacing.xl,
    borderRadius: radii.lg,
    width: '100%',
    marginBottom: spacing.xl,
    ...shadows.sm,
  },
  orderLabel: {
    fontSize: typography.size.sm,
    marginBottom: spacing.xs,
  },
  orderNumber: {
    fontSize: typography.size.xl,
    fontWeight: typography.weight.bold,
    letterSpacing: 1,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  infoText: {fontSize: typography.size.sm},
  actions: {
    paddingHorizontal: spacing.xl,
    gap: spacing.md,
  },
  viewOrderBtn: {
    height: 52,
    borderRadius: radii.md,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewOrderText: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.semibold,
  },
  shopBtn: {
    height: 52,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shopText: {
    color: colors.neutral[0],
    fontSize: typography.size.md,
    fontWeight: typography.weight.semibold,
  },
});
