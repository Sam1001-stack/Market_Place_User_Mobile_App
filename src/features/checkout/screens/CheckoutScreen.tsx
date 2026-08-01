import React, {useState} from 'react';
import {
  Image,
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
import {mockAddresses, mockShippingMethods} from '@data/mockData';
import type {Address, ShippingMethod} from '@core/types';
import type {CartStackParamList} from '@app/navigation/types';

type Props = NativeStackScreenProps<CartStackParamList, 'Checkout'>;

export default function CheckoutScreen({navigation}: Props) {
  const {theme} = useTheme();
  const insets = useSafeAreaInsets();
  const items = useCartStore(s => s.items);
  const [selectedAddress, setSelectedAddress] = useState<Address>(
    mockAddresses[0],
  );
  const [selectedShipping, setSelectedShipping] = useState<ShippingMethod>(
    mockShippingMethods[0],
  );

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const tax = +(subtotal * 0.08).toFixed(2);
  const total = subtotal + selectedShipping.price + tax;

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
          Checkout
        </Text>
        <View style={{width: 22}} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: 140}}>
        {/* Address */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
            Shipping Address
          </Text>
          {mockAddresses.map(addr => {
            const active = selectedAddress.id === addr.id;
            return (
              <Pressable
                key={addr.id}
                style={[
                  styles.addressCard,
                  {
                    backgroundColor: theme.colors.surface,
                    borderColor: active
                      ? theme.colors.primary
                      : theme.colors.border,
                  },
                ]}
                onPress={() => setSelectedAddress(addr)}>
                <View style={styles.radioRow}>
                  <View
                    style={[
                      styles.radio,
                      {borderColor: active ? theme.colors.primary : theme.colors.border},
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
                  <View style={styles.addressInfo}>
                    <View style={styles.addressLabelRow}>
                      <Text
                        style={[
                          styles.addressLabel,
                          {color: theme.colors.text},
                        ]}>
                        {addr.label}
                      </Text>
                      {addr.isDefault && (
                        <View
                          style={[
                            styles.defaultBadge,
                            {backgroundColor: theme.colors.primaryMuted},
                          ]}>
                          <Text
                            style={[
                              styles.defaultText,
                              {color: theme.colors.primary},
                            ]}>
                            Default
                          </Text>
                        </View>
                      )}
                    </View>
                    <Text
                      style={[
                        styles.addressLine,
                        {color: theme.colors.textSecondary},
                      ]}>
                      {addr.line1}
                      {addr.line2 ? `, ${addr.line2}` : ''}
                    </Text>
                    <Text
                      style={[
                        styles.addressLine,
                        {color: theme.colors.textSecondary},
                      ]}>
                      {addr.city}, {addr.state} {addr.postalCode}
                    </Text>
                  </View>
                </View>
              </Pressable>
            );
          })}
        </View>

        {/* Shipping Method */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
            Shipping Method
          </Text>
          {mockShippingMethods.map(method => {
            const active = selectedShipping.id === method.id;
            return (
              <Pressable
                key={method.id}
                style={[
                  styles.shippingCard,
                  {
                    backgroundColor: theme.colors.surface,
                    borderColor: active
                      ? theme.colors.primary
                      : theme.colors.border,
                  },
                ]}
                onPress={() => setSelectedShipping(method)}>
                <View style={styles.radioRow}>
                  <View
                    style={[
                      styles.radio,
                      {borderColor: active ? theme.colors.primary : theme.colors.border},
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
                  <View style={{flex: 1}}>
                    <Text style={[styles.shippingName, {color: theme.colors.text}]}>
                      {method.name}
                    </Text>
                    <Text
                      style={[
                        styles.shippingDesc,
                        {color: theme.colors.textSecondary},
                      ]}>
                      {method.estimatedDays} · {method.description}
                    </Text>
                  </View>
                  <Text style={[styles.shippingPrice, {color: theme.colors.text}]}>
                    ${method.price.toFixed(2)}
                  </Text>
                </View>
              </Pressable>
            );
          })}
        </View>

        {/* Order Summary */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
            Order Summary
          </Text>
          <View
            style={[
              styles.summaryCard,
              {backgroundColor: theme.colors.surface},
            ]}>
            {items.map(item => (
              <View key={item.id} style={styles.summaryItem}>
                <Image
                  source={{uri: item.product.images[0]}}
                  style={styles.summaryImage}
                />
                <View style={{flex: 1}}>
                  <Text
                    style={[styles.summaryName, {color: theme.colors.text}]}
                    numberOfLines={1}>
                    {item.product.name}
                  </Text>
                  <Text
                    style={[
                      styles.summaryQty,
                      {color: theme.colors.textSecondary},
                    ]}>
                    Qty: {item.quantity}
                    {item.variantName ? ` · ${item.variantName}` : ''}
                  </Text>
                </View>
                <Text
                  style={[
                    styles.summaryPrice,
                    {color: theme.colors.text},
                  ]}>
                  ${(item.price * item.quantity).toFixed(2)}
                </Text>
              </View>
            ))}
            <View
              style={[styles.divider, {backgroundColor: theme.colors.border}]}
            />
            <View style={styles.totalRow}>
              <Text style={[styles.totalLabel, {color: theme.colors.textSecondary}]}>
                Subtotal
              </Text>
              <Text style={[styles.totalVal, {color: theme.colors.text}]}>
                ${subtotal.toFixed(2)}
              </Text>
            </View>
            <View style={styles.totalRow}>
              <Text style={[styles.totalLabel, {color: theme.colors.textSecondary}]}>
                Shipping
              </Text>
              <Text style={[styles.totalVal, {color: theme.colors.text}]}>
                ${selectedShipping.price.toFixed(2)}
              </Text>
            </View>
            <View style={styles.totalRow}>
              <Text style={[styles.totalLabel, {color: theme.colors.textSecondary}]}>
                Tax
              </Text>
              <Text style={[styles.totalVal, {color: theme.colors.text}]}>
                ${tax.toFixed(2)}
              </Text>
            </View>
            <View
              style={[styles.divider, {backgroundColor: theme.colors.border}]}
            />
            <View style={styles.totalRow}>
              <Text style={[styles.grandLabel, {color: theme.colors.text}]}>
                Total
              </Text>
              <Text
                style={[styles.grandValue, {color: theme.colors.primary}]}>
                ${total.toFixed(2)}
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Bottom CTA */}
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
          onPress={() => navigation.navigate('Payment')}
          style={[styles.payBtn, {backgroundColor: theme.colors.primary}]}>
          <Text style={styles.payText}>Continue to Payment</Text>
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
  addressCard: {
    padding: spacing.lg,
    borderRadius: radii.lg,
    borderWidth: 1.5,
    marginBottom: spacing.sm,
  },
  radioRow: {flexDirection: 'row', alignItems: 'flex-start', gap: spacing.md},
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  radioFill: {width: 10, height: 10, borderRadius: 5},
  addressInfo: {flex: 1},
  addressLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.xs,
  },
  addressLabel: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.semibold,
  },
  defaultBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: radii.sm,
  },
  defaultText: {
    fontSize: typography.size.xs,
    fontWeight: typography.weight.medium,
  },
  addressLine: {fontSize: typography.size.sm, lineHeight: 20},
  shippingCard: {
    padding: spacing.lg,
    borderRadius: radii.lg,
    borderWidth: 1.5,
    marginBottom: spacing.sm,
  },
  shippingName: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.medium,
  },
  shippingDesc: {fontSize: typography.size.sm, marginTop: 2},
  shippingPrice: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.semibold,
  },
  summaryCard: {
    padding: spacing.lg,
    borderRadius: radii.lg,
    ...shadows.sm,
  },
  summaryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  summaryImage: {width: 48, height: 48, borderRadius: radii.sm},
  summaryName: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.medium,
  },
  summaryQty: {fontSize: typography.size.xs, marginTop: 2},
  summaryPrice: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.semibold,
  },
  divider: {height: StyleSheet.hairlineWidth, marginVertical: spacing.md},
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  totalLabel: {fontSize: typography.size.sm},
  totalVal: {fontSize: typography.size.sm, fontWeight: typography.weight.medium},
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
  payBtn: {
    height: 52,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  payText: {
    color: colors.neutral[0],
    fontSize: typography.size.md,
    fontWeight: typography.weight.semibold,
  },
});
