import React, {useState} from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {useTheme} from '@shared/theme';
import {colors, spacing, radii, typography, shadows} from '@shared/theme';
import {Text, Button, EmptyState} from '@shared/components';
import {useCartStore} from '@features/cart/store/cartStore';
import type {CartItem} from '@core/types';
import type {CartStackParamList} from '@app/navigation/types';

type Props = NativeStackScreenProps<CartStackParamList, 'Cart'>;

export default function CartScreen({navigation}: Props) {
  const {theme} = useTheme();
  const insets = useSafeAreaInsets();
  const items = useCartStore(s => s.items);
  const updateQty = useCartStore(s => s.updateQuantity);
  const removeItem = useCartStore(s => s.removeItem);
  const couponCode = useCartStore(s => s.couponCode);
  const applyCoupon = useCartStore(s => s.applyCoupon);
  const [couponInput, setCouponInput] = useState('');

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const shipping = subtotal > 75 ? 0 : 9.99;
  const total = subtotal + shipping;

  const vendorGroups = items.reduce<Record<string, CartItem[]>>((acc, item) => {
    const vid = item.product.vendorId;
    if (!acc[vid]) {
      acc[vid] = [];
    }
    acc[vid].push(item);
    return acc;
  }, {});

  if (items.length === 0) {
    return (
      <View
        style={[
          styles.container,
          {backgroundColor: theme.colors.background, paddingTop: insets.top},
        ]}>
        <View style={styles.header}>
          <Text style={[styles.title, {color: theme.colors.text}]}>Cart</Text>
        </View>
        <EmptyState
          icon="shopping-cart"
          title="Your cart is empty"
          subtitle="Browse products and add items to your cart"
        />
      </View>
    );
  }

  return (
    <View
      style={[
        styles.container,
        {backgroundColor: theme.colors.background, paddingTop: insets.top},
      ]}>
      <View style={styles.header}>
        <Text style={[styles.title, {color: theme.colors.text}]}>
          Cart ({items.length})
        </Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: 200}}>
        {Object.entries(vendorGroups).map(([vendorId, vendorItems]) => (
          <View
            key={vendorId}
            style={[styles.vendorGroup, {backgroundColor: theme.colors.surface}]}>
            <View style={styles.vendorHeader}>
              <Icon name="shopping-bag" size={14} color={theme.colors.primary} />
              <Text style={[styles.vendorName, {color: theme.colors.text}]}>
                {vendorItems[0].product.vendor?.name ?? 'Vendor'}
              </Text>
            </View>

            {vendorItems.map(item => (
              <View key={item.id} style={styles.itemRow}>
                <Image
                  source={{uri: item.product.images[0]}}
                  style={styles.itemImage}
                />
                <View style={styles.itemInfo}>
                  <Text
                    style={[styles.itemName, {color: theme.colors.text}]}
                    numberOfLines={2}>
                    {item.product.name}
                  </Text>
                  {item.variantName && (
                    <Text
                      style={[
                        styles.variantLabel,
                        {color: theme.colors.textMuted},
                      ]}>
                      {item.variantName}
                    </Text>
                  )}
                  <Text
                    style={[styles.itemPrice, {color: theme.colors.primary}]}>
                    ${item.price.toFixed(2)}
                  </Text>

                  <View style={styles.qtyRow}>
                    <View
                      style={[
                        styles.stepper,
                        {borderColor: theme.colors.border},
                      ]}>
                      <Pressable
                        style={styles.stepperBtn}
                        onPress={() =>
                          updateQty(item.id, item.quantity - 1)
                        }>
                        <Icon
                          name="minus"
                          size={16}
                          color={theme.colors.text}
                        />
                      </Pressable>
                      <Text
                        style={[styles.qtyText, {color: theme.colors.text}]}>
                        {item.quantity}
                      </Text>
                      <Pressable
                        style={styles.stepperBtn}
                        onPress={() =>
                          updateQty(item.id, item.quantity + 1)
                        }>
                        <Icon
                          name="plus"
                          size={16}
                          color={theme.colors.text}
                        />
                      </Pressable>
                    </View>
                    <Pressable
                      onPress={() => removeItem(item.id)}
                      hitSlop={8}>
                      <Icon
                        name="trash-2"
                        size={18}
                        color={theme.colors.error}
                      />
                    </Pressable>
                  </View>
                </View>
              </View>
            ))}
          </View>
        ))}

        {/* Coupon */}
        <View style={[styles.couponRow, {borderColor: theme.colors.border}]}>
          <TextInput
            style={[
              styles.couponInput,
              {
                backgroundColor: theme.colors.surface,
                borderColor: theme.colors.border,
                color: theme.colors.text,
              },
            ]}
            placeholder="Coupon code"
            placeholderTextColor={theme.colors.textMuted}
            value={couponInput}
            onChangeText={setCouponInput}
            autoCapitalize="characters"
          />
          <Pressable
            style={[styles.couponBtn, {backgroundColor: theme.colors.primary}]}
            onPress={() => {
              if (couponInput.trim()) {
                applyCoupon(couponInput.trim());
                setCouponInput('');
              }
            }}>
            <Text style={styles.couponBtnText}>Apply</Text>
          </Pressable>
        </View>
        {couponCode && (
          <View style={styles.appliedCoupon}>
            <Icon name="tag" size={14} color={colors.semantic.success} />
            <Text
              style={[styles.couponApplied, {color: colors.semantic.success}]}>
              {couponCode} applied
            </Text>
            <Pressable onPress={() => applyCoupon(null)}>
              <Icon name="x" size={14} color={theme.colors.textMuted} />
            </Pressable>
          </View>
        )}

        {/* Summary */}
        <View
          style={[
            styles.summary,
            {backgroundColor: theme.colors.surface},
          ]}>
          <View style={styles.summaryRow}>
            <Text style={[styles.summaryLabel, {color: theme.colors.textSecondary}]}>
              Subtotal
            </Text>
            <Text style={[styles.summaryValue, {color: theme.colors.text}]}>
              ${subtotal.toFixed(2)}
            </Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={[styles.summaryLabel, {color: theme.colors.textSecondary}]}>
              Shipping
            </Text>
            <Text style={[styles.summaryValue, {color: theme.colors.text}]}>
              {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
            </Text>
          </View>
          {shipping === 0 && (
            <View style={styles.freeShipBadge}>
              <Icon name="truck" size={13} color={colors.semantic.success} />
              <Text style={styles.freeShipText}>
                Free shipping on orders over $75
              </Text>
            </View>
          )}
          <View
            style={[
              styles.divider,
              {backgroundColor: theme.colors.border},
            ]}
          />
          <View style={styles.summaryRow}>
            <Text style={[styles.totalLabel, {color: theme.colors.text}]}>
              Total
            </Text>
            <Text style={[styles.totalValue, {color: theme.colors.primary}]}>
              ${total.toFixed(2)}
            </Text>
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
        <View>
          <Text style={[styles.bottomTotal, {color: theme.colors.textSecondary}]}>
            Total
          </Text>
          <Text style={[styles.bottomPrice, {color: theme.colors.text}]}>
            ${total.toFixed(2)}
          </Text>
        </View>
        <Button
          onPress={() => navigation.navigate('Checkout')}
          style={[styles.checkoutBtn, {backgroundColor: theme.colors.primary}]}>
          <Text style={styles.checkoutText}>Checkout</Text>
        </Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1},
  header: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
  },
  title: {
    fontSize: typography.size.xl,
    fontWeight: typography.weight.bold,
  },
  vendorGroup: {
    marginHorizontal: spacing.xl,
    marginBottom: spacing.md,
    borderRadius: radii.lg,
    padding: spacing.lg,
    ...shadows.sm,
  },
  vendorHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.md,
    paddingBottom: spacing.md,
  },
  vendorName: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.semibold,
  },
  itemRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  itemImage: {
    width: 90,
    height: 90,
    borderRadius: radii.md,
  },
  itemInfo: {flex: 1},
  itemName: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.medium,
    marginBottom: spacing.xxs,
  },
  variantLabel: {fontSize: typography.size.xs, marginBottom: spacing.xs},
  itemPrice: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.bold,
    marginBottom: spacing.sm,
  },
  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: radii.md,
    overflow: 'hidden',
  },
  stepperBtn: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyText: {
    width: 30,
    textAlign: 'center',
    fontSize: typography.size.md,
    fontWeight: typography.weight.semibold,
  },
  couponRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingHorizontal: spacing.xl,
    marginTop: spacing.sm,
    marginBottom: spacing.sm,
  },
  couponInput: {
    flex: 1,
    height: 44,
    borderRadius: radii.md,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
    fontSize: typography.size.sm,
  },
  couponBtn: {
    height: 44,
    paddingHorizontal: spacing.xl,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  couponBtnText: {
    color: colors.neutral[0],
    fontSize: typography.size.sm,
    fontWeight: typography.weight.semibold,
  },
  appliedCoupon: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.xl,
    marginBottom: spacing.md,
  },
  couponApplied: {
    flex: 1,
    fontSize: typography.size.sm,
    fontWeight: typography.weight.medium,
  },
  summary: {
    marginHorizontal: spacing.xl,
    padding: spacing.lg,
    borderRadius: radii.lg,
    ...shadows.sm,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  summaryLabel: {fontSize: typography.size.sm},
  summaryValue: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.medium,
  },
  freeShipBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginBottom: spacing.md,
  },
  freeShipText: {
    fontSize: typography.size.xs,
    color: colors.semantic.success,
  },
  divider: {height: StyleSheet.hairlineWidth, marginBottom: spacing.md},
  totalLabel: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.semibold,
  },
  totalValue: {
    fontSize: typography.size.lg,
    fontWeight: typography.weight.bold,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
    borderTopWidth: StyleSheet.hairlineWidth,
    ...shadows.md,
  },
  bottomTotal: {fontSize: typography.size.xs},
  bottomPrice: {
    fontSize: typography.size.lg,
    fontWeight: typography.weight.bold,
  },
  checkoutBtn: {
    height: 48,
    paddingHorizontal: spacing['3xl'],
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkoutText: {
    color: colors.neutral[0],
    fontSize: typography.size.md,
    fontWeight: typography.weight.semibold,
  },
});
