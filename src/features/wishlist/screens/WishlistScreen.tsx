import React from 'react';
import {
  Dimensions,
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
import {Text, EmptyState} from '@shared/components';
import {productService} from '@core/api/services';
import {useWishlistStore} from '@features/wishlist/store/wishlistStore';
import {useCartStore} from '@features/cart/store/cartStore';
import type {Product} from '@core/types';
import type {AccountStackParamList} from '@app/navigation/types';

type Props = NativeStackScreenProps<AccountStackParamList, 'Wishlist'>;
const {width: SCREEN_W} = Dimensions.get('window');

export default function WishlistScreen({navigation}: Props) {
  const {theme} = useTheme();
  const insets = useSafeAreaInsets();
  const wishIds = useWishlistStore(s => s.ids);
  const toggleWish = useWishlistStore(s => s.toggle);
  const addToCart = useCartStore(s => s.addItem);

  const {data: allProducts} = useQuery({
    queryKey: ['products'],
    queryFn: () => productService.getProducts(),
  });

  const wishProducts = ((allProducts ?? []) as Product[]).filter(p =>
    wishIds.includes(p.id),
  );

  const renderItem = ({item}: {item: Product}) => (
    <View
      style={[styles.card, {backgroundColor: theme.colors.surface}]}>
      <Image source={{uri: item.images[0]}} style={styles.image} />
      <View style={styles.info}>
        <Text
          style={[styles.name, {color: theme.colors.text}]}
          numberOfLines={2}>
          {item.name}
        </Text>
        <Text style={[styles.brand, {color: theme.colors.textSecondary}]}>
          {item.brand}
        </Text>
        <View style={styles.priceRow}>
          <Text style={[styles.price, {color: theme.colors.primary}]}>
            ${item.price.toFixed(2)}
          </Text>
          {item.compareAtPrice && (
            <Text style={[styles.oldPrice, {color: theme.colors.textMuted}]}>
              ${item.compareAtPrice.toFixed(2)}
            </Text>
          )}
        </View>
        <View style={styles.actionsRow}>
          <Pressable
            style={[styles.cartBtn, {backgroundColor: theme.colors.primary}]}
            onPress={() => addToCart(item)}>
            <Icon name="shopping-cart" size={14} color={colors.neutral[0]} />
            <Text style={styles.cartBtnText}>Add to Cart</Text>
          </Pressable>
          <Pressable
            style={[styles.removeBtn, {borderColor: theme.colors.border}]}
            onPress={() => toggleWish(item.id)}>
            <Icon name="x" size={16} color={theme.colors.textMuted} />
          </Pressable>
        </View>
      </View>
    </View>
  );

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
          Wishlist ({wishProducts.length})
        </Text>
        <View style={{width: 22}} />
      </View>

      <FlatList
        data={wishProducts}
        keyExtractor={p => p.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={renderItem}
        ListEmptyComponent={
          <EmptyState
            icon="heart"
            title="Your wishlist is empty"
            subtitle="Save items you love for later"
          />
        }
      />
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
  list: {paddingHorizontal: spacing.xl, paddingBottom: 100},
  card: {
    flexDirection: 'row',
    borderRadius: radii.lg,
    overflow: 'hidden',
    marginBottom: spacing.md,
    ...shadows.sm,
  },
  image: {width: 120, height: 140},
  info: {
    flex: 1,
    padding: spacing.md,
    justifyContent: 'space-between',
  },
  name: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.medium,
  },
  brand: {fontSize: typography.size.xs, marginTop: 2},
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  price: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.bold,
  },
  oldPrice: {
    fontSize: typography.size.xs,
    textDecorationLine: 'line-through',
  },
  actionsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  cartBtn: {
    flex: 1,
    flexDirection: 'row',
    height: 34,
    borderRadius: radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
  },
  cartBtnText: {
    color: colors.neutral[0],
    fontSize: typography.size.xs,
    fontWeight: typography.weight.semibold,
  },
  removeBtn: {
    width: 34,
    height: 34,
    borderRadius: radii.sm,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
