import React, {useCallback, useRef, useState} from 'react';
import {
  Dimensions,
  FlatList,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Feather';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {useQuery} from '@tanstack/react-query';
import {useTheme} from '@shared/theme';
import {colors, spacing, radii, typography, shadows} from '@shared/theme';
import {Text, SectionHeader, SkeletonHome} from '@shared/components';
import {homeService} from '@core/api/services';
import type {Banner, Category, Product, Vendor} from '@core/types';
import type {HomeStackParamList} from '@app/navigation/types';

type Props = NativeStackScreenProps<HomeStackParamList, 'Home'>;
const {width: SCREEN_W} = Dimensions.get('window');
const BANNER_W = SCREEN_W - spacing.xl * 2;
const BANNER_H = 170;

export default function HomeScreen({navigation}: Props) {
  const {theme} = useTheme();
  const insets = useSafeAreaInsets();
  const bannerRef = useRef<FlatList<Banner>>(null);
  const [bannerIdx, setBannerIdx] = useState(0);

  const {data, isLoading} = useQuery({
    queryKey: ['home'],
    queryFn: homeService.getHome,
  });

  const onBannerScroll = useCallback((e: any) => {
    const idx = Math.round(e.nativeEvent.contentOffset.x / BANNER_W);
    setBannerIdx(idx);
  }, []);

  if (isLoading || !data) {
    return (
      <View
        style={[
          styles.container,
          {backgroundColor: theme.colors.background, paddingTop: insets.top},
        ]}>
        <SkeletonHome />
      </View>
    );
  }

  const {banners, categories, vendors, featured, trending, recommended} = data;

  const renderBanner = ({item}: {item: Banner}) => (
    <View style={styles.bannerCard}>
      <Image source={{uri: item.image}} style={styles.bannerImage} />
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.65)']}
        style={styles.bannerGradient}>
        <Text style={styles.bannerTitle}>{item.title}</Text>
        <Text style={styles.bannerSub}>{item.subtitle}</Text>
        <View style={styles.bannerCta}>
          <Text style={styles.bannerCtaText}>{item.cta}</Text>
          <Icon name="arrow-right" size={14} color={colors.neutral[0]} />
        </View>
      </LinearGradient>
    </View>
  );

  const renderCategory = ({item}: {item: Category}) => (
    <Pressable
      style={[
        styles.catChip,
        {backgroundColor: theme.colors.surface, ...shadows.sm},
      ]}
      onPress={() =>
        navigation.navigate('ProductList', {
          categoryId: item.id,
          title: item.name,
        })
      }>
      <View
        style={[styles.catIcon, {backgroundColor: theme.colors.primaryMuted}]}>
        <Icon name={mapCatIcon(item.icon)} size={18} color={theme.colors.primary} />
      </View>
      <Text
        style={[styles.catName, {color: theme.colors.text}]}
        numberOfLines={1}>
        {item.name}
      </Text>
    </Pressable>
  );

  const renderVendor = ({item}: {item: Vendor}) => (
    <Pressable
      style={[styles.vendorCard, {backgroundColor: theme.colors.surface}]}
      onPress={() => navigation.navigate('VendorStore', {vendorId: item.id})}>
      <Image source={{uri: item.logo}} style={styles.vendorLogo} />
      <Text
        style={[styles.vendorName, {color: theme.colors.text}]}
        numberOfLines={1}>
        {item.name}
      </Text>
      <View style={styles.vendorMeta}>
        <Icon name="star" size={12} color={colors.accent[500]} />
        <Text style={[styles.vendorRating, {color: theme.colors.textSecondary}]}>
          {item.rating}
        </Text>
      </View>
      {item.verified && (
        <View style={styles.verifiedBadge}>
          <Icon name="check-circle" size={12} color={colors.semantic.success} />
          <Text style={[styles.verifiedText, {color: colors.semantic.success}]}>
            Verified
          </Text>
        </View>
      )}
    </Pressable>
  );

  const renderProduct = ({item}: {item: Product}) => (
    <Pressable
      style={[styles.productCard, {backgroundColor: theme.colors.surface}]}
      onPress={() =>
        navigation.navigate('ProductDetails', {productId: item.id})
      }>
      <Image source={{uri: item.images[0]}} style={styles.productImage} />
      {item.compareAtPrice && (
        <View style={styles.saleBadge}>
          <Text style={styles.saleText}>
            {Math.round(
              ((item.compareAtPrice - item.price) / item.compareAtPrice) * 100,
            )}
            % OFF
          </Text>
        </View>
      )}
      <View style={styles.productInfo}>
        <Text
          style={[styles.productName, {color: theme.colors.text}]}
          numberOfLines={2}>
          {item.name}
        </Text>
        <View style={styles.priceRow}>
          <Text style={[styles.price, {color: theme.colors.primary}]}>
            ${item.price.toFixed(2)}
          </Text>
          {item.compareAtPrice && (
            <Text
              style={[
                styles.comparePrice,
                {color: theme.colors.textMuted},
              ]}>
              ${item.compareAtPrice.toFixed(2)}
            </Text>
          )}
        </View>
        <View style={styles.ratingRow}>
          <Icon name="star" size={12} color={colors.accent[500]} />
          <Text
            style={[styles.ratingText, {color: theme.colors.textSecondary}]}>
            {item.rating} ({item.reviewCount})
          </Text>
        </View>
      </View>
    </Pressable>
  );

  const renderRecommended = ({item}: {item: Product}) => (
    <Pressable
      style={[
        styles.recCard,
        {backgroundColor: theme.colors.surface, ...shadows.sm},
      ]}
      onPress={() =>
        navigation.navigate('ProductDetails', {productId: item.id})
      }>
      <Image source={{uri: item.images[0]}} style={styles.recImage} />
      <View style={styles.recInfo}>
        <Text
          style={[styles.recName, {color: theme.colors.text}]}
          numberOfLines={2}>
          {item.name}
        </Text>
        <Text style={[styles.recPrice, {color: theme.colors.primary}]}>
          ${item.price.toFixed(2)}
        </Text>
        <View style={styles.ratingRow}>
          <Icon name="star" size={11} color={colors.accent[500]} />
          <Text style={[styles.ratingText, {color: theme.colors.textSecondary}]}>
            {item.rating}
          </Text>
        </View>
      </View>
    </Pressable>
  );

  return (
    <ScrollView
      style={[styles.container, {backgroundColor: theme.colors.background}]}
      contentContainerStyle={{paddingTop: insets.top + spacing.md, paddingBottom: 100}}
      showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.headerRow}>
        <View>
          <Text style={[styles.greeting, {color: theme.colors.textSecondary}]}>
            Welcome back
          </Text>
          <Text style={[styles.headerName, {color: theme.colors.text}]}>
            Discover Vendora
          </Text>
        </View>
        <Pressable
          style={[styles.bellBtn, {backgroundColor: theme.colors.surface}]}
          onPress={() =>
            navigation.getParent()?.getParent()?.navigate('AccountTab', {
              screen: 'Notifications',
            })
          }>
          <Icon name="bell" size={20} color={theme.colors.text} />
          <View style={styles.bellDot} />
        </Pressable>
      </View>

      {/* Search Bar */}
      <Pressable
        style={[
          styles.searchBar,
          {backgroundColor: theme.colors.surface, borderColor: theme.colors.border},
        ]}
        onPress={() => navigation.navigate('Search')}>
        <Icon name="search" size={18} color={theme.colors.textMuted} />
        <Text style={[styles.searchPlaceholder, {color: theme.colors.textMuted}]}>
          Search products, brands…
        </Text>
      </Pressable>

      {/* Banners */}
      <FlatList
        ref={bannerRef}
        data={banners}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        snapToInterval={BANNER_W + spacing.md}
        decelerationRate="fast"
        contentContainerStyle={styles.bannerList}
        keyExtractor={b => b.id}
        renderItem={renderBanner}
        onMomentumScrollEnd={onBannerScroll}
      />
      <View style={styles.dotsRow}>
        {banners.map((_: Banner, i: number) => (
          <View
            key={i}
            style={[
              styles.dot,
              {
                backgroundColor:
                  i === bannerIdx
                    ? theme.colors.primary
                    : theme.colors.border,
                width: i === bannerIdx ? 20 : 6,
              },
            ]}
          />
        ))}
      </View>

      {/* Categories */}
      <SectionHeader title="Categories" />
      <FlatList
        data={categories}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.horizList}
        keyExtractor={c => c.id}
        renderItem={renderCategory}
      />

      {/* Featured Vendors */}
      <SectionHeader title="Featured Vendors" />
      <FlatList
        data={vendors}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.horizList}
        keyExtractor={v => v.id}
        renderItem={renderVendor}
      />

      {/* Featured Products */}
      <SectionHeader
        title="Featured Products"
        actionLabel="See All"
        onAction={() =>
          navigation.navigate('ProductList', {title: 'Featured'})
        }
      />
      <FlatList
        data={featured}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.horizList}
        keyExtractor={p => p.id}
        renderItem={renderProduct}
      />

      {/* Trending */}
      <SectionHeader
        title="Trending Now"
        actionLabel="See All"
        onAction={() =>
          navigation.navigate('ProductList', {title: 'Trending'})
        }
      />
      <FlatList
        data={trending}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.horizList}
        keyExtractor={p => p.id}
        renderItem={renderProduct}
      />

      {/* Recommended Grid */}
      <SectionHeader title="Recommended for You" />
      <View style={styles.recGrid}>
        {recommended.map((item: Product) => (
          <View key={item.id} style={styles.recCol}>
            {renderRecommended({item})}
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

function mapCatIcon(icon: string): string {
  const map: Record<string, string> = {
    laptop: 'monitor',
    mobile: 'smartphone',
    headphones: 'headphones',
    shirt: 'tag',
    male: 'user',
    female: 'user',
    watch: 'watch',
    home: 'home',
    'football-ball': 'activity',
    spa: 'heart',
    'shopping-basket': 'shopping-bag',
    child: 'smile',
    car: 'truck',
  };
  return map[icon] || 'grid';
}

const styles = StyleSheet.create({
  container: {flex: 1},
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    marginBottom: spacing.lg,
  },
  greeting: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.regular,
  },
  headerName: {
    fontSize: typography.size.xl,
    fontWeight: typography.weight.bold,
  },
  bellBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.sm,
  },
  bellDot: {
    position: 'absolute',
    top: 10,
    right: 11,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.accent[500],
    borderWidth: 1.5,
    borderColor: colors.neutral[0],
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: spacing.xl,
    height: 48,
    borderRadius: radii.md,
    borderWidth: 1,
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
    marginBottom: spacing.xl,
  },
  searchPlaceholder: {
    fontSize: typography.size.md,
  },
  bannerList: {paddingHorizontal: spacing.xl, gap: spacing.md},
  bannerCard: {
    width: BANNER_W,
    height: BANNER_H,
    borderRadius: radii.xl,
    overflow: 'hidden',
  },
  bannerImage: {width: '100%', height: '100%'},
  bannerGradient: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
    padding: spacing.lg,
  },
  bannerTitle: {
    fontSize: typography.size.xl,
    fontWeight: typography.weight.bold,
    color: colors.neutral[0],
  },
  bannerSub: {
    fontSize: typography.size.sm,
    color: 'rgba(255,255,255,0.85)',
    marginTop: spacing.xxs,
  },
  bannerCta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: spacing.sm,
  },
  bannerCtaText: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.semibold,
    color: colors.neutral[0],
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.xs,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  dot: {height: 6, borderRadius: 3},
  horizList: {paddingHorizontal: spacing.xl, gap: spacing.md},
  catChip: {
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: radii.lg,
    minWidth: 80,
  },
  catIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  catName: {
    fontSize: typography.size.xs,
    fontWeight: typography.weight.medium,
  },
  vendorCard: {
    width: 130,
    alignItems: 'center',
    padding: spacing.lg,
    borderRadius: radii.lg,
    ...shadows.sm,
  },
  vendorLogo: {
    width: 52,
    height: 52,
    borderRadius: 26,
    marginBottom: spacing.sm,
  },
  vendorName: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.semibold,
    textAlign: 'center',
  },
  vendorMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginTop: spacing.xs,
  },
  vendorRating: {fontSize: typography.size.xs},
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginTop: spacing.xs,
  },
  verifiedText: {fontSize: typography.size.xs, fontWeight: typography.weight.medium},
  productCard: {
    width: 155,
    borderRadius: radii.lg,
    overflow: 'hidden',
    ...shadows.sm,
  },
  productImage: {width: '100%', height: 155},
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
  productInfo: {padding: spacing.md},
  productName: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.medium,
    lineHeight: typography.size.sm * typography.lineHeight.snug,
    marginBottom: spacing.xs,
  },
  priceRow: {flexDirection: 'row', alignItems: 'center', gap: spacing.sm},
  price: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.bold,
  },
  comparePrice: {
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
  recGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: spacing.xl,
    gap: spacing.md,
  },
  recCol: {width: (SCREEN_W - spacing.xl * 2 - spacing.md) / 2},
  recCard: {borderRadius: radii.lg, overflow: 'hidden'},
  recImage: {width: '100%', height: 170},
  recInfo: {padding: spacing.md},
  recName: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.medium,
    marginBottom: spacing.xs,
  },
  recPrice: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.bold,
  },
});
