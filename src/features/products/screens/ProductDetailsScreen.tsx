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
import Icon from 'react-native-vector-icons/Feather';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {useQuery} from '@tanstack/react-query';
import {useTheme} from '@shared/theme';
import {colors, spacing, radii, typography, shadows} from '@shared/theme';
import {Text, RatingStars, SectionHeader, SkeletonBox} from '@shared/components';
import {productService} from '@core/api/services';
import {useCartStore} from '@features/cart/store/cartStore';
import {useWishlistStore} from '@features/wishlist/store/wishlistStore';
import {mockReviews} from '@data/mockData';
import type {Product, ProductVariant} from '@core/types';
import type {HomeStackParamList} from '@app/navigation/types';

type Props = NativeStackScreenProps<HomeStackParamList, 'ProductDetails'>;
const {width: SCREEN_W} = Dimensions.get('window');

export default function ProductDetailsScreen({navigation, route}: Props) {
  const {theme} = useTheme();
  const insets = useSafeAreaInsets();
  const {productId} = route.params;
  const addItem = useCartStore(s => s.addItem);
  const toggleWish = useWishlistStore(s => s.toggle);
  const isWished = useWishlistStore(s => s.isInWishlist(productId));
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(
    null,
  );
  const [imageIdx, setImageIdx] = useState(0);
  const galleryRef = useRef<FlatList>(null);

  const {data: product, isLoading} = useQuery<Product | undefined>({
    queryKey: ['product', productId],
    queryFn: () => productService.getProduct(productId),
  });

  const {data: related} = useQuery<Product[]>({
    queryKey: ['related', productId],
    queryFn: () => productService.getRelated(productId),
  });

  const reviews = mockReviews.filter(r => r.productId === productId);

  const onGalleryScroll = useCallback((e: any) => {
    const idx = Math.round(e.nativeEvent.contentOffset.x / SCREEN_W);
    setImageIdx(idx);
  }, []);

  const activePrice = selectedVariant?.price ?? product?.price ?? 0;
  const activeCompare =
    selectedVariant?.compareAtPrice ?? product?.compareAtPrice;
  const discount = activeCompare
    ? Math.round(((activeCompare - activePrice) / activeCompare) * 100)
    : 0;

  if (isLoading || !product) {
    return (
      <View
        style={[
          styles.container,
          {backgroundColor: theme.colors.background, paddingTop: insets.top},
        ]}>
        <SkeletonBox style={{width: SCREEN_W, height: SCREEN_W * 0.85}} />
        <View style={{padding: spacing.xl, gap: spacing.md}}>
          <SkeletonBox style={{width: '70%', height: 20}} />
          <SkeletonBox style={{width: '40%', height: 24}} />
          <SkeletonBox style={{width: '100%', height: 80}} />
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, {backgroundColor: theme.colors.background}]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: 120}}>
        {/* Image Gallery */}
        <View>
          <FlatList
            ref={galleryRef}
            data={product.images}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={onGalleryScroll}
            keyExtractor={(_, i) => String(i)}
            renderItem={({item: uri}) => (
              <Image source={{uri}} style={styles.galleryImage} />
            )}
          />
          {/* Back & Wish */}
          <View style={[styles.galleryNav, {top: insets.top + spacing.sm}]}>
            <Pressable
              style={[styles.navBtn, {backgroundColor: theme.colors.surface}]}
              onPress={() => navigation.goBack()}>
              <Icon name="arrow-left" size={20} color={theme.colors.text} />
            </Pressable>
            <Pressable
              style={[styles.navBtn, {backgroundColor: theme.colors.surface}]}
              onPress={() => toggleWish(productId)}>
              <Icon
                name="heart"
                size={20}
                color={isWished ? colors.accent[500] : theme.colors.text}
              />
            </Pressable>
          </View>
          {/* Dots */}
          <View style={styles.galleryDots}>
            {product.images.map((_: string, i: number) => (
              <View
                key={i}
                style={[
                  styles.dot,
                  {
                    backgroundColor:
                      i === imageIdx
                        ? theme.colors.primary
                        : 'rgba(255,255,255,0.6)',
                    width: i === imageIdx ? 20 : 6,
                  },
                ]}
              />
            ))}
          </View>
          {discount > 0 && (
            <View style={styles.discountTag}>
              <Text style={styles.discountText}>{discount}% OFF</Text>
            </View>
          )}
        </View>

        {/* Product Info */}
        <View style={styles.section}>
          {product.vendor && (
            <Text style={[styles.brandLabel, {color: theme.colors.accent}]}>
              {product.vendor.name}
            </Text>
          )}
          <Text style={[styles.productName, {color: theme.colors.text}]}>
            {product.name}
          </Text>
          <View style={styles.ratingRow}>
            <RatingStars rating={product.rating} size={16} />
            <Text style={[styles.ratingText, {color: theme.colors.textSecondary}]}>
              {product.rating} ({product.reviewCount} reviews)
            </Text>
            <Text style={[styles.soldText, {color: theme.colors.textMuted}]}>
              · {product.soldCount.toLocaleString()} sold
            </Text>
          </View>
          <View style={styles.priceRow}>
            <Text style={[styles.price, {color: theme.colors.primary}]}>
              ${activePrice.toFixed(2)}
            </Text>
            {activeCompare && (
              <Text style={[styles.comparePrice, {color: theme.colors.textMuted}]}>
                ${activeCompare.toFixed(2)}
              </Text>
            )}
          </View>
        </View>

        {/* Variants */}
        {product.variants && product.variants.length > 0 && (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
              {product.variants[0].options[0]?.label ?? 'Variant'}
            </Text>
            <View style={styles.variantRow}>
              {product.variants.map((v: ProductVariant) => {
                const active = selectedVariant?.id === v.id;
                return (
                  <Pressable
                    key={v.id}
                    style={[
                      styles.variantChip,
                      {
                        backgroundColor: active
                          ? theme.colors.primary
                          : theme.colors.surface,
                        borderColor: active
                          ? theme.colors.primary
                          : theme.colors.border,
                      },
                    ]}
                    onPress={() =>
                      setSelectedVariant(active ? null : v)
                    }>
                    <Text
                      style={[
                        styles.variantText,
                        {
                          color: active
                            ? colors.neutral[0]
                            : theme.colors.text,
                        },
                      ]}>
                      {v.name}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        )}

        {/* Vendor Card */}
        {product.vendor && (
          <Pressable
            style={[
              styles.vendorCard,
              {
                backgroundColor: theme.colors.surface,
                borderColor: theme.colors.border,
              },
            ]}
            onPress={() =>
              navigation.navigate('VendorStore', {
                vendorId: product.vendor!.id,
              })
            }>
            <Image
              source={{uri: product.vendor.logo}}
              style={styles.vendorLogo}
            />
            <View style={styles.vendorInfo}>
              <View style={styles.vendorNameRow}>
                <Text
                  style={[styles.vendorName, {color: theme.colors.text}]}>
                  {product.vendor.name}
                </Text>
                {product.vendor.verified && (
                  <Icon
                    name="check-circle"
                    size={14}
                    color={colors.semantic.success}
                  />
                )}
              </View>
              <Text
                style={[
                  styles.vendorLocation,
                  {color: theme.colors.textSecondary},
                ]}>
                {product.vendor.location}
              </Text>
            </View>
            <Icon
              name="chevron-right"
              size={18}
              color={theme.colors.textMuted}
            />
          </Pressable>
        )}

        {/* Description */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
            Description
          </Text>
          <Text
            style={[styles.description, {color: theme.colors.textSecondary}]}>
            {product.description}
          </Text>
        </View>

        {/* Specifications */}
        {product.specifications && product.specifications.length > 0 && (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
              Specifications
            </Text>
            {product.specifications.map((spec: {label: string; value: string}, i: number) => (
              <View
                key={i}
                style={[
                  styles.specRow,
                  {
                    backgroundColor:
                      i % 2 === 0
                        ? theme.colors.surfaceMuted
                        : 'transparent',
                  },
                ]}>
                <Text
                  style={[
                    styles.specLabel,
                    {color: theme.colors.textSecondary},
                  ]}>
                  {spec.label}
                </Text>
                <Text style={[styles.specValue, {color: theme.colors.text}]}>
                  {spec.value}
                </Text>
              </View>
            ))}
          </View>
        )}

        {/* Reviews */}
        {reviews.length > 0 && (
          <View style={styles.section}>
            <SectionHeader
              title={`Reviews (${product.reviewCount})`}
            />
            {reviews.slice(0, 3).map(r => (
              <View
                key={r.id}
                style={[
                  styles.reviewCard,
                  {borderColor: theme.colors.border},
                ]}>
                <View style={styles.reviewHeader}>
                  <Text style={[styles.reviewUser, {color: theme.colors.text}]}>
                    {r.userName}
                  </Text>
                  <RatingStars rating={r.rating} size={13} />
                </View>
                <Text
                  style={[
                    styles.reviewTitle,
                    {color: theme.colors.text},
                  ]}>
                  {r.title}
                </Text>
                <Text
                  style={[
                    styles.reviewBody,
                    {color: theme.colors.textSecondary},
                  ]}>
                  {r.body}
                </Text>
                {r.verifiedPurchase && (
                  <View style={styles.vpBadge}>
                    <Icon
                      name="check"
                      size={12}
                      color={colors.semantic.success}
                    />
                    <Text style={styles.vpText}>Verified purchase</Text>
                  </View>
                )}
              </View>
            ))}
          </View>
        )}

        {/* Related Products */}
        {related && related.length > 0 && (
          <View style={styles.section}>
            <SectionHeader title="You May Also Like" />
            <FlatList
              data={related}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{gap: spacing.md}}
              keyExtractor={p => p.id}
              renderItem={({item}: {item: Product}) => (
                <Pressable
                  style={[
                    styles.relCard,
                    {backgroundColor: theme.colors.surface},
                  ]}
                  onPress={() =>
                    navigation.push('ProductDetails', {
                      productId: item.id,
                    })
                  }>
                  <Image
                    source={{uri: item.images[0]}}
                    style={styles.relImage}
                  />
                  <View style={styles.relInfo}>
                    <Text
                      style={[styles.relName, {color: theme.colors.text}]}
                      numberOfLines={1}>
                      {item.name}
                    </Text>
                    <Text
                      style={[
                        styles.relPrice,
                        {color: theme.colors.primary},
                      ]}>
                      ${item.price.toFixed(2)}
                    </Text>
                  </View>
                </Pressable>
              )}
            />
          </View>
        )}
      </ScrollView>

      {/* Sticky Bottom */}
      <View
        style={[
          styles.bottomBar,
          {
            backgroundColor: theme.colors.surface,
            borderTopColor: theme.colors.border,
            paddingBottom: insets.bottom || spacing.lg,
          },
        ]}>
        <Pressable
          style={[styles.wishBtn, {borderColor: theme.colors.border}]}
          onPress={() => toggleWish(productId)}>
          <Icon
            name="heart"
            size={22}
            color={isWished ? colors.accent[500] : theme.colors.textMuted}
          />
        </Pressable>
        <Pressable
          style={[styles.addCartBtn, {backgroundColor: theme.colors.surface, borderColor: theme.colors.primary}]}
          onPress={() => addItem(product, selectedVariant ?? undefined)}>
          <Text style={[styles.addCartText, {color: theme.colors.primary}]}>
            Add to Cart
          </Text>
        </Pressable>
        <Pressable
          style={[styles.buyBtn, {backgroundColor: theme.colors.primary}]}
          onPress={() => {
            addItem(product, selectedVariant ?? undefined);
            navigation
              .getParent()
              ?.getParent()
              ?.navigate('CartTab', {screen: 'Checkout'});
          }}>
          <Text style={styles.buyText}>Buy Now</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1},
  galleryImage: {width: SCREEN_W, height: SCREEN_W * 0.85, resizeMode: 'cover'},
  galleryNav: {
    position: 'absolute',
    left: spacing.lg,
    right: spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  navBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.sm,
  },
  galleryDots: {
    position: 'absolute',
    bottom: spacing.md,
    alignSelf: 'center',
    flexDirection: 'row',
    gap: spacing.xs,
  },
  dot: {height: 6, borderRadius: 3},
  discountTag: {
    position: 'absolute',
    bottom: spacing.md,
    left: spacing.lg,
    backgroundColor: colors.accent[500],
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radii.sm,
  },
  discountText: {
    color: colors.neutral[0],
    fontSize: typography.size.xs,
    fontWeight: typography.weight.bold,
  },
  section: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl,
  },
  brandLabel: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.semibold,
    marginBottom: spacing.xs,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  productName: {
    fontSize: typography.size['2xl'],
    fontWeight: typography.weight.bold,
    lineHeight: typography.size['2xl'] * typography.lineHeight.snug,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  ratingText: {fontSize: typography.size.sm},
  soldText: {fontSize: typography.size.sm},
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: spacing.md,
    marginTop: spacing.md,
  },
  price: {
    fontSize: typography.size['3xl'],
    fontWeight: typography.weight.extrabold,
  },
  comparePrice: {
    fontSize: typography.size.lg,
    textDecorationLine: 'line-through',
  },
  sectionTitle: {
    fontSize: typography.size.lg,
    fontWeight: typography.weight.semibold,
    marginBottom: spacing.md,
  },
  variantRow: {flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm},
  variantChip: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: radii.md,
    borderWidth: 1,
  },
  variantText: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.medium,
  },
  vendorCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: spacing.xl,
    marginTop: spacing.xl,
    padding: spacing.lg,
    borderRadius: radii.lg,
    borderWidth: 1,
  },
  vendorLogo: {width: 44, height: 44, borderRadius: 22},
  vendorInfo: {flex: 1, marginLeft: spacing.md},
  vendorNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  vendorName: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.semibold,
  },
  vendorLocation: {fontSize: typography.size.sm, marginTop: 2},
  description: {
    fontSize: typography.size.md,
    lineHeight: typography.size.md * typography.lineHeight.relaxed,
  },
  specRow: {
    flexDirection: 'row',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderRadius: radii.sm,
  },
  specLabel: {
    flex: 1,
    fontSize: typography.size.sm,
    fontWeight: typography.weight.medium,
  },
  specValue: {
    flex: 1,
    fontSize: typography.size.sm,
    textAlign: 'right',
  },
  reviewCard: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    paddingBottom: spacing.lg,
    marginBottom: spacing.lg,
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  reviewUser: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.semibold,
  },
  reviewTitle: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.medium,
    marginBottom: spacing.xs,
  },
  reviewBody: {
    fontSize: typography.size.sm,
    lineHeight: typography.size.sm * typography.lineHeight.relaxed,
  },
  vpBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: spacing.sm,
  },
  vpText: {
    fontSize: typography.size.xs,
    color: colors.semantic.success,
    fontWeight: typography.weight.medium,
  },
  relCard: {
    width: 130,
    borderRadius: radii.lg,
    overflow: 'hidden',
    ...shadows.sm,
  },
  relImage: {width: 130, height: 130},
  relInfo: {padding: spacing.sm},
  relName: {fontSize: typography.size.xs, fontWeight: typography.weight.medium},
  relPrice: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.bold,
    marginTop: spacing.xxs,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
    borderTopWidth: StyleSheet.hairlineWidth,
    ...shadows.md,
  },
  wishBtn: {
    width: 48,
    height: 48,
    borderRadius: radii.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addCartBtn: {
    flex: 1,
    height: 48,
    borderRadius: radii.md,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addCartText: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.semibold,
  },
  buyBtn: {
    flex: 1,
    height: 48,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buyText: {
    color: colors.neutral[0],
    fontSize: typography.size.md,
    fontWeight: typography.weight.semibold,
  },
});
