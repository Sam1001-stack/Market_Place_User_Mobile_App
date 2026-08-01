import React, {useState} from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {useTheme} from '@shared/theme';
import {colors, spacing, radii, typography, shadows} from '@shared/theme';
import {Text, Button} from '@shared/components';
import {useCartStore} from '@features/cart/store/cartStore';
import type {CartStackParamList} from '@app/navigation/types';

type Props = NativeStackScreenProps<CartStackParamList, 'Payment'>;

type PaymentOption = {
  id: string;
  label: string;
  icon: string;
  sublabel?: string;
};

const PAYMENT_OPTIONS: PaymentOption[] = [
  {id: 'card', label: 'Credit / Debit Card', icon: 'credit-card', sublabel: 'Visa, Mastercard, Amex'},
  {id: 'wallet', label: 'Vendora Wallet', icon: 'briefcase', sublabel: 'Balance: $86.40'},
  {id: 'paypal', label: 'PayPal', icon: 'globe', sublabel: 'alex.morgan@email.com'},
  {id: 'cod', label: 'Cash on Delivery', icon: 'dollar-sign', sublabel: 'Pay when you receive'},
];

export default function PaymentScreen({navigation}: Props) {
  const {theme} = useTheme();
  const insets = useSafeAreaInsets();
  const clearCart = useCartStore(s => s.clearCart);
  const items = useCartStore(s => s.items);
  const [selected, setSelected] = useState('card');
  const [loading, setLoading] = useState(false);

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const shipping = 9.99;
  const tax = +(subtotal * 0.08).toFixed(2);
  const total = subtotal + shipping + tax;

  const onPlaceOrder = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    const orderNumber = `VD-${10500 + Math.floor(Math.random() * 500)}`;
    clearCart();
    setLoading(false);
    navigation.navigate('OrderConfirmation', {orderNumber});
  };

  return (
    <View
      style={[
        styles.container,
        {backgroundColor: theme.colors.background, paddingTop: insets.top},
      ]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} hitSlop={8}>
          <Icon name="arrow-left" size={22} color={theme.colors.text} />
        </Pressable>
        <Text style={[styles.title, {color: theme.colors.text}]}>
          Payment
        </Text>
        <View style={{width: 22}} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: 140}}>
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
            Select Payment Method
          </Text>
          {PAYMENT_OPTIONS.map(opt => {
            const active = selected === opt.id;
            return (
              <Pressable
                key={opt.id}
                style={[
                  styles.optionCard,
                  {
                    backgroundColor: theme.colors.surface,
                    borderColor: active
                      ? theme.colors.primary
                      : theme.colors.border,
                  },
                ]}
                onPress={() => setSelected(opt.id)}>
                <View
                  style={[
                    styles.iconCircle,
                    {
                      backgroundColor: active
                        ? theme.colors.primaryMuted
                        : theme.colors.surfaceMuted,
                    },
                  ]}>
                  <Icon
                    name={opt.icon}
                    size={20}
                    color={active ? theme.colors.primary : theme.colors.textSecondary}
                  />
                </View>
                <View style={{flex: 1}}>
                  <Text style={[styles.optionLabel, {color: theme.colors.text}]}>
                    {opt.label}
                  </Text>
                  {opt.sublabel && (
                    <Text
                      style={[
                        styles.optionSub,
                        {color: theme.colors.textSecondary},
                      ]}>
                      {opt.sublabel}
                    </Text>
                  )}
                </View>
                <View
                  style={[
                    styles.radio,
                    {
                      borderColor: active
                        ? theme.colors.primary
                        : theme.colors.border,
                    },
                  ]}>
                  {active && (
                    <View
                      style={[
                        styles.radioFill,
                        {backgroundColor: theme.colors.primary},
                      ]}
                    />
                  )}
                </View>
              </Pressable>
            );
          })}
        </View>

        {/* Amount */}
        <View style={styles.section}>
          <View
            style={[
              styles.amountCard,
              {backgroundColor: theme.colors.surface},
            ]}>
            <View style={styles.amountRow}>
              <Text style={[styles.amountLabel, {color: theme.colors.textSecondary}]}>
                Items ({items.length})
              </Text>
              <Text style={[styles.amountVal, {color: theme.colors.text}]}>
                ${subtotal.toFixed(2)}
              </Text>
            </View>
            <View style={styles.amountRow}>
              <Text style={[styles.amountLabel, {color: theme.colors.textSecondary}]}>
                Shipping
              </Text>
              <Text style={[styles.amountVal, {color: theme.colors.text}]}>
                ${shipping.toFixed(2)}
              </Text>
            </View>
            <View style={styles.amountRow}>
              <Text style={[styles.amountLabel, {color: theme.colors.textSecondary}]}>
                Tax
              </Text>
              <Text style={[styles.amountVal, {color: theme.colors.text}]}>
                ${tax.toFixed(2)}
              </Text>
            </View>
            <View
              style={[styles.divider, {backgroundColor: theme.colors.border}]}
            />
            <View style={styles.amountRow}>
              <Text style={[styles.grandLabel, {color: theme.colors.text}]}>
                Total
              </Text>
              <Text style={[styles.grandValue, {color: theme.colors.primary}]}>
                ${total.toFixed(2)}
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Bottom */}
      <View
        style={[
          styles.bottomBar,
          {
            backgroundColor: theme.colors.surface,
            borderTopColor: theme.colors.border,
            paddingBottom: insets.bottom || spacing.lg,
          },
        ]}>
        <Button
          onPress={onPlaceOrder}
          style={[styles.placeBtn, {backgroundColor: theme.colors.primary}]}
          disabled={loading}>
          <Icon name="lock" size={16} color={colors.neutral[0]} />
          <Text style={styles.placeText}>
            {loading ? 'Processing…' : `Place Order · $${total.toFixed(2)}`}
          </Text>
        </Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1},
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
  },
  title: {
    fontSize: typography.size.lg,
    fontWeight: typography.weight.semibold,
  },
  section: {
    paddingHorizontal: spacing.xl,
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.semibold,
    marginBottom: spacing.md,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
    borderRadius: radii.lg,
    borderWidth: 1.5,
    marginBottom: spacing.sm,
    gap: spacing.md,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionLabel: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.medium,
  },
  optionSub: {fontSize: typography.size.sm, marginTop: 2},
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioFill: {width: 12, height: 12, borderRadius: 6},
  amountCard: {
    padding: spacing.lg,
    borderRadius: radii.lg,
    ...shadows.sm,
  },
  amountRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  amountLabel: {fontSize: typography.size.sm},
  amountVal: {fontSize: typography.size.sm, fontWeight: typography.weight.medium},
  divider: {height: StyleSheet.hairlineWidth, marginBottom: spacing.md},
  grandLabel: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.semibold,
  },
  grandValue: {
    fontSize: typography.size.lg,
    fontWeight: typography.weight.bold,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
    borderTopWidth: StyleSheet.hairlineWidth,
    ...shadows.md,
  },
  placeBtn: {
    height: 52,
    borderRadius: radii.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  placeText: {
    color: colors.neutral[0],
    fontSize: typography.size.md,
    fontWeight: typography.weight.semibold,
  },
});
