import React from 'react';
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
import {useQuery} from '@tanstack/react-query';
import {useTheme} from '@shared/theme';
import {colors, spacing, radii, typography, shadows} from '@shared/theme';
import {Text, Button, SkeletonBox} from '@shared/components';
import {orderService} from '@core/api/services';
import {format} from 'date-fns';
import type {Order, OrderItem} from '@core/types';
import type {OrdersStackParamList} from '@app/navigation/types';

type Props = NativeStackScreenProps<OrdersStackParamList, 'OrderDetails'>;

export default function OrderDetailsScreen({navigation, route}: Props) {
  const {theme} = useTheme();
  const insets = useSafeAreaInsets();
  const {orderId} = route.params;

  const {data: order, isLoading} = useQuery<Order | undefined>({
    queryKey: ['order', orderId],
    queryFn: () => orderService.getOrder(orderId),
  });

  if (isLoading || !order) {
    return (
      <View
        style={[
          styles.container,
          {backgroundColor: theme.colors.background, paddingTop: insets.top},
        ]}>
        <View style={styles.header}>
          <Pressable onPress={() => navigation.goBack()} hitSlop={8}>
            <Icon name="arrow-left" size={22} color={theme.colors.text} />
          </Pressable>
          <Text style={[styles.title, {color: theme.colors.text}]}>
            Order Details
          </Text>
          <View style={{width: 22}} />
        </View>
        <View style={{padding: spacing.xl, gap: spacing.md}}>
          <SkeletonBox style={{width: '100%', height: 120, borderRadius: radii.lg}} />
          <SkeletonBox style={{width: '100%', height: 200, borderRadius: radii.lg}} />
        </View>
      </View>
    );
  }

  const canCancel = ['pending', 'confirmed'].includes(order.status);
  const canTrack = !!order.trackingEvents && order.trackingEvents.length > 0;

  return (
    <View
      style={[
        styles.container,
        {backgroundColor: theme.colors.background, paddingTop: insets.top},
      ]}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} hitSlop={8}>
          <Icon name="arrow-left" size={22} color={theme.colors.text} />
        </Pressable>
        <Text style={[styles.title, {color: theme.colors.text}]}>
          {order.orderNumber}
        </Text>
        <View style={{width: 22}} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: 120}}>
        {/* Status */}
        <View
          style={[
            styles.statusCard,
            {backgroundColor: theme.colors.surface},
          ]}>
          <View style={styles.statusRow}>
            <Text style={[styles.statusLabel, {color: theme.colors.textSecondary}]}>
              Status
            </Text>
            <Text style={[styles.statusValue, {color: theme.colors.primary}]}>
              {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
            </Text>
          </View>
          <View style={styles.statusRow}>
            <Text style={[styles.statusLabel, {color: theme.colors.textSecondary}]}>
              Placed
            </Text>
            <Text style={[styles.statusValue, {color: theme.colors.text}]}>
              {format(new Date(order.createdAt), 'MMM d, yyyy h:mm a')}
            </Text>
          </View>
          <View style={styles.statusRow}>
            <Text style={[styles.statusLabel, {color: theme.colors.textSecondary}]}>
              Payment
            </Text>
            <Text style={[styles.statusValue, {color: theme.colors.text}]}>
              {order.paymentMethod}
            </Text>
          </View>
          {order.trackingNumber && (
            <View style={styles.statusRow}>
              <Text style={[styles.statusLabel, {color: theme.colors.textSecondary}]}>
                Tracking
              </Text>
              <Text style={[styles.trackingNum, {color: theme.colors.primary}]}>
                {order.trackingNumber}
              </Text>
            </View>
          )}
        </View>

        {canTrack && (
          <View style={styles.section}>
            <Button
              onPress={() =>
                navigation.navigate('Tracking', {orderId: order.id})
              }
              style={[
                styles.trackBtn,
                {borderColor: theme.colors.primary},
              ]}>
              <Icon name="map-pin" size={16} color={theme.colors.primary} />
              <Text
                style={[styles.trackBtnText, {color: theme.colors.primary}]}>
                Track Order
              </Text>
            </Button>
          </View>
        )}

        {/* Items */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
            Items
          </Text>
          {order.items.map((item: OrderItem) => (
            <View
              key={item.id}
              style={[styles.itemRow, {borderColor: theme.colors.border}]}>
              <Image
                source={{uri: item.productImage}}
                style={styles.itemImage}
              />
              <View style={{flex: 1}}>
                <Text style={[styles.itemName, {color: theme.colors.text}]}>
                  {item.productName}
                </Text>
                {item.variantName && (
                  <Text
                    style={[
                      styles.itemVariant,
                      {color: theme.colors.textMuted},
                    ]}>
                    {item.variantName}
                  </Text>
                )}
                <Text
                  style={[
                    styles.itemMeta,
                    {color: theme.colors.textSecondary},
                  ]}>
                  Qty: {item.quantity} · {item.vendorName}
                </Text>
              </View>
              <Text style={[styles.itemPrice, {color: theme.colors.text}]}>
                ${(item.price * item.quantity).toFixed(2)}
              </Text>
            </View>
          ))}
        </View>

        {/* Address */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
            Shipping Address
          </Text>
          <View
            style={[
              styles.addressCard,
              {backgroundColor: theme.colors.surface},
            ]}>
            <Text style={[styles.addrName, {color: theme.colors.text}]}>
              {order.shippingAddress.fullName}
            </Text>
            <Text style={[styles.addrLine, {color: theme.colors.textSecondary}]}>
              {order.shippingAddress.line1}
              {order.shippingAddress.line2
                ? `, ${order.shippingAddress.line2}`
                : ''}
            </Text>
            <Text style={[styles.addrLine, {color: theme.colors.textSecondary}]}>
              {order.shippingAddress.city}, {order.shippingAddress.state}{' '}
              {order.shippingAddress.postalCode}
            </Text>
          </View>
        </View>

        {/* Totals */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
            Order Summary
          </Text>
          <View
            style={[
              styles.totalsCard,
              {backgroundColor: theme.colors.surface},
            ]}>
            {[
              {label: 'Subtotal', value: order.subtotal},
              {label: 'Shipping', value: order.shipping},
              {label: 'Tax', value: order.tax},
              ...(order.discount > 0
                ? [{label: 'Discount', value: -order.discount}]
                : []),
            ].map((row, i) => (
              <View key={i} style={styles.totalRow}>
                <Text style={[styles.totalLabel, {color: theme.colors.textSecondary}]}>
                  {row.label}
                </Text>
                <Text style={[styles.totalVal, {color: theme.colors.text}]}>
                  {row.value < 0 ? '-' : ''}${Math.abs(row.value).toFixed(2)}
                </Text>
              </View>
            ))}
            <View
              style={[styles.divider, {backgroundColor: theme.colors.border}]}
            />
            <View style={styles.totalRow}>
              <Text style={[styles.grandLabel, {color: theme.colors.text}]}>
                Total
              </Text>
              <Text style={[styles.grandValue, {color: theme.colors.primary}]}>
                ${order.total.toFixed(2)}
              </Text>
            </View>
          </View>
        </View>

        {/* Actions */}
        {canCancel && (
          <View style={styles.section}>
            <Pressable style={[styles.cancelBtn, {borderColor: theme.colors.error}]}>
              <Text style={[styles.cancelText, {color: theme.colors.error}]}>
                Cancel Order
              </Text>
            </Pressable>
          </View>
        )}
      </ScrollView>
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
  statusCard: {
    marginHorizontal: spacing.xl,
    padding: spacing.lg,
    borderRadius: radii.lg,
    marginBottom: spacing.md,
    ...shadows.sm,
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  statusLabel: {fontSize: typography.size.sm},
  statusValue: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.medium,
  },
  trackingNum: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.medium,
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
  trackBtn: {
    height: 44,
    borderRadius: radii.md,
    borderWidth: 1.5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  trackBtnText: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.semibold,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  itemImage: {width: 56, height: 56, borderRadius: radii.sm},
  itemName: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.medium,
  },
  itemVariant: {fontSize: typography.size.xs, marginTop: 2},
  itemMeta: {fontSize: typography.size.xs, marginTop: 2},
  itemPrice: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.semibold,
  },
  addressCard: {
    padding: spacing.lg,
    borderRadius: radii.lg,
    ...shadows.sm,
  },
  addrName: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.medium,
    marginBottom: spacing.xs,
  },
  addrLine: {fontSize: typography.size.sm, lineHeight: 20},
  totalsCard: {
    padding: spacing.lg,
    borderRadius: radii.lg,
    ...shadows.sm,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  totalLabel: {fontSize: typography.size.sm},
  totalVal: {fontSize: typography.size.sm, fontWeight: typography.weight.medium},
  divider: {height: StyleSheet.hairlineWidth, marginVertical: spacing.md},
  grandLabel: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.semibold,
  },
  grandValue: {
    fontSize: typography.size.lg,
    fontWeight: typography.weight.bold,
  },
  cancelBtn: {
    height: 44,
    borderRadius: radii.md,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelText: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.semibold,
  },
});
