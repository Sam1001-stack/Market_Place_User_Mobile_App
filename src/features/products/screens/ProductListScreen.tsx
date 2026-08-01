import React, {useState} from 'react';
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
import {Text, SkeletonProductCard} from '@shared/components';
import {productService} from '@core/api/services';
import type {Product, SearchFilters} from '@core/types';
import type {HomeStackParamList} from '@app/navigation/types';

type Props = NativeStackScreenProps<HomeStackParamList, 'ProductList'>;
const {width: SCREEN_W} = Dimensions.get('window');
const CARD_W = (SCREEN_W - spacing.xl * 2 - spacing.md) / 2;

const SORT_OPTIONS: {label: string; value: SearchFilters['sortBy']}[] = [
  {label: 'Latest', value: 'latest'},
  {label: 'Popular', value: 'popular'},
  {label: 'Price ↑', value: 'price_asc'},
  {label: 'Price ↓', value: 'price_desc'},
  {label: 'Rating', value: 'rating'},
];

export default function ProductListScreen({navigation, route}: Props) {
  const {theme} = useTheme();
  const insets = useSafeAreaInsets();
  const {categoryId, query, title} = route.params;
  const [sortBy, setSortBy] = useState<SearchFilters['sortBy']>('popular');

  const {data: products, isLoading} = useQuery({
    queryKey: ['products', categoryId, query, sortBy],
    queryFn: () =>
      productService.getProducts({categoryId, query, sortBy}),
  });

  const renderItem = ({item}: {item: Product}) => (
    <Pressable
      style={[styles.card, {backgroundColor: theme.colors.surface}]}
      onPress={() =>
        navigation.navigate('ProductDetails', {productId: item.id})
      }>
      <Image source={{uri: item.images[0]}} style={styles.image} />
      {item.compareAtPrice && (
        <View style={styles.saleBadge}>
          <Text style={styles.saleText}>
            -{Math.round(
              ((item.compareAtPrice - item.price) / item.compareAtPrice) * 100,
            )}
            %
          </Text>
        </View>
      )}
      <View style={styles.info}>
        <Text
          style={[styles.name, {color: theme.colors.text}]}
          numberOfLines={2}>
          {item.name}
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
        <View style={styles.ratingRow}>
          <Icon name="star" size={12} color={colors.accent[500]} />
          <Text style={[styles.ratingText, {color: theme.colors.textSecondary}]}>
            {item.rating} ({item.reviewCount})
          </Text>
        </View>
      </View>
    </Pressable>
  );

  const renderSkeleton = () => (
    <View style={styles.skeletonGrid}>
      {Array.from({length: 6}).map((_, i) => (
        <View key={i} style={styles.skeletonCol}>
          <SkeletonProductCard />
        </View>
      ))}
    </View>
  );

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
          {title ?? 'Products'}
        </Text>
        <View style={styles.headerRight} />
      </View>

      {/* Sort chips */}
      <FlatList
        data={SORT_OPTIONS}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipsList}
        keyExtractor={s => s.value!}
        renderItem={({item: opt}) => (
          <Pressable
            style={[
              styles.chip,
              {
                backgroundColor:
                  sortBy === opt.value
                    ? theme.colors.primary
                    : theme.colors.surface,
                borderColor:
                  sortBy === opt.value
                    ? theme.colors.primary
                    : theme.colors.border,
              },
            ]}
            onPress={() => setSortBy(opt.value)}>
            <Text
              style={[
                styles.chipText,
                {
                  color:
                    sortBy === opt.value
                      ? colors.neutral[0]
                      : theme.colors.text,
                },
              ]}>
              {opt.label}
            </Text>
          </Pressable>
        )}
      />

      {/* Products grid */}
      {isLoading ? (
        renderSkeleton()
      ) : (
        <FlatList
          data={products}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.grid}
          showsVerticalScrollIndicator={false}
          keyExtractor={p => p.id}
          renderItem={renderItem}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Icon
                name="inbox"
                size={48}
                color={theme.colors.textMuted}
              />
              <Text
                style={[styles.emptyText, {color: theme.colors.textMuted}]}>
                No products found
              </Text>
            </View>
          }
        />
      )}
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
  headerRight: {width: 22},
  chipsList: {
    paddingHorizontal: spacing.xl,
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  chip: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radii.full,
    borderWidth: 1,
  },
  chipText: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.medium,
  },
  grid: {paddingHorizontal: spacing.xl, paddingBottom: 100},
  row: {gap: spacing.md, marginBottom: spacing.md},
  card: {
    width: CARD_W,
    borderRadius: radii.lg,
    overflow: 'hidden',
    ...shadows.sm,
  },
  image: {width: '100%', height: CARD_W},
  saleBadge: {
    position: 'absolute',
    top: spacing.sm,
    left: spacing.sm,
    backgroundColor: colors.accent[500],
    borderRadius: radii.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
  },
  saleText: {
    fontSize: typography.size.xs,
    fontWeight: typography.weight.bold,
    color: colors.neutral[0],
  },
  info: {padding: spacing.md},
  name: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.medium,
    marginBottom: spacing.xs,
  },
  priceRow: {flexDirection: 'row', alignItems: 'center', gap: spacing.sm},
  price: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.bold,
  },
  oldPrice: {
    fontSize: typography.size.xs,
    textDecorationLine: 'line-through',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginTop: spacing.xs,
  },
  ratingText: {fontSize: typography.size.xs},
  skeletonGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: spacing.xl,
    gap: spacing.md,
  },
  skeletonCol: {width: CARD_W},
  empty: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 100,
    gap: spacing.md,
  },
  emptyText: {fontSize: typography.size.md},
});
