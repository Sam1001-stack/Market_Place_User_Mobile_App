import React from 'react';
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {useQuery} from '@tanstack/react-query';
import {useTheme} from '@shared/theme';
import {colors, spacing, radii, typography, shadows} from '@shared/theme';
import {Text, Badge, EmptyState, SkeletonBox} from '@shared/components';
import {orderService} from '@core/api/services';
import {format} from 'date-fns';
import type {Order, OrderStatus} from '@core/types';
import type {OrdersStackParamList} from '@app/navigation/types';

type Props = NativeStackScreenProps<OrdersStackParamList, 'OrderHistory'>;

const STATUS_COLORS: Record<OrderStatus, {bg: string; text: string}> = {
  pending: {bg: '#FEF3C7', text: '#D97706'},
  confirmed: {bg: '#DBEAFE', text: '#2563EB'},
  processing: {bg: '#DBEAFE', text: '#2563EB'},
  shipped: {bg: '#E6F7EF', text: '#159F5C'},
  delivered: {bg: '#E6F7EF', text: '#159F5C'},
  completed: {bg: '#E8F5F0', text: '#0D3B2E'},
  cancelled: {bg: '#FEE2E2', text: '#DC2626'},
  returned: {bg: '#FEE2E2', text: '#DC2626'},
};

export default function OrderHistoryScreen({navigation}: Props) {
  const {theme} = useTheme();
  const insets = useSafeAreaInsets();

  const {data: orders, isLoading} = useQuery({
    queryKey: ['orders'],
    queryFn: orderService.getOrders,
  });

  const renderOrder = ({item}: {item: Order}) => {
    const statusColor = STATUS_COLORS[item.status];
    return (
      <Pressable
        style={[styles.orderCard, {backgroundColor: theme.colors.surface}]}
        onPress={() =>
          navigation.navigate('OrderDetails', {orderId: item.id})
        }>
        <View style={styles.orderHeader}>
          <View>
            <Text style={[styles.orderNumber, {color: theme.colors.text}]}>
              {item.orderNumber}
            </Text>
            <Text
              style={[
                styles.orderDate,
                {color: theme.colors.textSecondary},
              ]}>
              {format(new Date(item.createdAt), 'MMM d, yyyy')}
            </Text>
          </View>
          <View
            style={[styles.statusBadge, {backgroundColor: statusColor.bg}]}>
            <Text style={[styles.statusText, {color: statusColor.text}]}>
              {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
            </Text>
          </View>
        </View>

        <View style={styles.itemsPreview}>
          {item.items.slice(0, 3).map(oi => (
            <Image
              key={oi.id}
              source={{uri: oi.productImage}}
              style={styles.itemThumb}
            />
          ))}
          {item.items.length > 3 && (
            <View
              style={[
                styles.moreThumb,
                {backgroundColor: theme.colors.surfaceMuted},
              ]}>
              <Text style={[styles.moreText, {color: theme.colors.textSecondary}]}>
                +{item.items.length - 3}
              </Text>
            </View>
          )}
        </View>

        <View
          style={[styles.orderFooter, {borderTopColor: theme.colors.border}]}>
          <Text style={[styles.itemCountText, {color: theme.colors.textSecondary}]}>
            {item.items.length} item{item.items.length > 1 ? 's' : ''}
          </Text>
          <Text style={[styles.orderTotal, {color: theme.colors.text}]}>
            ${item.total.toFixed(2)}
          </Text>
        </View>
      </Pressable>
    );
  };

  return (
    <View
      style={[
        styles.container,
        {backgroundColor: theme.colors.background, paddingTop: insets.top},
      ]}>
      <View style={styles.header}>
        <Text style={[styles.title, {color: theme.colors.text}]}>
          My Orders
        </Text>
      </View>

      {isLoading ? (
        <View style={styles.skeletonWrap}>
          {Array.from({length: 3}).map((_, i) => (
            <SkeletonBox
              key={i}
              style={{
                width: '100%',
                height: 140,
                borderRadius: radii.lg,
                marginBottom: spacing.md,
              }}
            />
          ))}
        </View>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={o => o.id}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          renderItem={renderOrder}
          ListEmptyComponent={
            <EmptyState
              icon="package"
              title="No orders yet"
              subtitle="Your order history will appear here"
            />
          }
        />
      )}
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
  list: {paddingHorizontal: spacing.xl, paddingBottom: 100},
  orderCard: {
    borderRadius: radii.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...shadows.sm,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  orderNumber: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.semibold,
  },
  orderDate: {fontSize: typography.size.sm, marginTop: 2},
  statusBadge: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radii.full,
  },
  statusText: {
    fontSize: typography.size.xs,
    fontWeight: typography.weight.semibold,
  },
  itemsPreview: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  itemThumb: {
    width: 52,
    height: 52,
    borderRadius: radii.sm,
  },
  moreThumb: {
    width: 52,
    height: 52,
    borderRadius: radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  moreText: {fontSize: typography.size.sm, fontWeight: typography.weight.medium},
  orderFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: spacing.md,
  },
  itemCountText: {fontSize: typography.size.sm},
  orderTotal: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.bold,
  },
  skeletonWrap: {paddingHorizontal: spacing.xl},
});
