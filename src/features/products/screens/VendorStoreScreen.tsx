import React from 'react';
import {
  Dimensions,
  FlatList,
  Image,
  Pressable,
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
import {Text, SkeletonProductCard} from '@shared/components';
import {vendorService} from '@core/api/services';
import type {Product} from '@core/types';
import type {HomeStackParamList} from '@app/navigation/types';

type Props = NativeStackScreenProps<HomeStackParamList, 'VendorStore'>;
const {width: SCREEN_W} = Dimensions.get('window');
const CARD_W = (SCREEN_W - spacing.xl * 2 - spacing.md) / 2;

export default function VendorStoreScreen({navigation, route}: Props) {
  const {theme} = useTheme();
  const insets = useSafeAreaInsets();
  const {vendorId} = route.params;

  const {data: vendor} = useQuery({
    queryKey: ['vendor', vendorId],
    queryFn: () => vendorService.getVendor(vendorId),
  });

  const {data: products, isLoading} = useQuery({
    queryKey: ['vendorProducts', vendorId],
    queryFn: () => vendorService.getVendorProducts(vendorId),
  });

  const renderProduct = ({item}: {item: Product}) => (
    <Pressable
      style={[styles.card, {backgroundColor: theme.colors.surface}]}
      onPress={() =>
        navigation.navigate('ProductDetails', {productId: item.id})
      }>
      <Image source={{uri: item.images[0]}} style={styles.cardImage} />
      <View style={styles.cardInfo}>
        <Text
          style={[styles.cardName, {color: theme.colors.text}]}
          numberOfLines={2}>
          {item.name}
        </Text>
        <Text style={[styles.cardPrice, {color: theme.colors.primary}]}>
          ${item.price.toFixed(2)}
        </Text>
        <View style={styles.ratingRow}>
          <Icon name="star" size={12} color={colors.accent[500]} />
          <Text style={[styles.ratingText, {color: theme.colors.textSecondary}]}>
            {item.rating}
          </Text>
        </View>
      </View>
    </Pressable>
  );

  return (
    <View style={[styles.container, {backgroundColor: theme.colors.background}]}>
      {/* Cover + Header */}
      <View style={styles.coverWrap}>
        {vendor?.coverImage && (
          <Image source={{uri: vendor.coverImage}} style={styles.coverImage} />
        )}
        <LinearGradient
          colors={['rgba(0,0,0,0.3)', 'rgba(0,0,0,0.7)']}
          style={styles.coverOverlay}
        />
        <View style={[styles.backRow, {top: insets.top + spacing.sm}]}>
          <Pressable
            style={styles.backBtn}
            onPress={() => navigation.goBack()}>
            <Icon name="arrow-left" size={20} color={colors.neutral[0]} />
          </Pressable>
        </View>
        <View style={styles.vendorOverlay}>
          {vendor && (
            <>
              <Image source={{uri: vendor.logo}} style={styles.vendorLogo} />
              <Text style={styles.vendorName}>{vendor.name}</Text>
              <View style={styles.metaRow}>
                {vendor.verified && (
                  <View style={styles.verifiedBadge}>
                    <Icon name="check-circle" size={13} color={colors.semantic.success} />
                    <Text style={styles.verifiedText}>Verified</Text>
                  </View>
                )}
                <Text style={styles.metaText}>
                  <Icon name="star" size={13} color={colors.accent[400]} />{' '}
                  {vendor.rating} ({vendor.reviewCount})
                </Text>
                <Text style={styles.metaText}>
                  <Icon name="package" size={13} color="rgba(255,255,255,0.7)" />{' '}
                  {vendor.productCount} products
                </Text>
              </View>
              <Text style={styles.vendorLocation}>
                <Icon name="map-pin" size={12} color="rgba(255,255,255,0.6)" />{' '}
                {vendor.location}
              </Text>
            </>
          )}
        </View>
      </View>

      {/* Products */}
      {isLoading ? (
        <View style={styles.skeletonGrid}>
          {Array.from({length: 4}).map((_, i) => (
            <View key={i} style={{width: CARD_W}}>
              <SkeletonProductCard />
            </View>
          ))}
        </View>
      ) : (
        <FlatList
          data={products}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.grid}
          showsVerticalScrollIndicator={false}
          keyExtractor={p => p.id}
          renderItem={renderProduct}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Icon name="inbox" size={40} color={theme.colors.textMuted} />
              <Text style={[styles.emptyText, {color: theme.colors.textMuted}]}>
                No products yet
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
  coverWrap: {height: 260, position: 'relative'},
  coverImage: {width: '100%', height: '100%'},
  coverOverlay: {...StyleSheet.absoluteFillObject},
  backRow: {position: 'absolute', left: spacing.lg},
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  vendorOverlay: {
    position: 'absolute',
    bottom: spacing.xl,
    left: spacing.xl,
    right: spacing.xl,
    alignItems: 'center',
  },
  vendorLogo: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: colors.neutral[0],
    marginBottom: spacing.sm,
  },
  vendorName: {
    fontSize: typography.size.xl,
    fontWeight: typography.weight.bold,
    color: colors.neutral[0],
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginTop: spacing.sm,
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  verifiedText: {
    fontSize: typography.size.xs,
    color: colors.semantic.success,
    fontWeight: typography.weight.medium,
  },
  metaText: {
    fontSize: typography.size.xs,
    color: 'rgba(255,255,255,0.85)',
  },
  vendorLocation: {
    fontSize: typography.size.xs,
    color: 'rgba(255,255,255,0.6)',
    marginTop: spacing.xs,
  },
  grid: {paddingHorizontal: spacing.xl, paddingTop: spacing.xl, paddingBottom: 100},
  row: {gap: spacing.md, marginBottom: spacing.md},
  card: {
    width: CARD_W,
    borderRadius: radii.lg,
    overflow: 'hidden',
    ...shadows.sm,
  },
  cardImage: {width: '100%', height: CARD_W},
  cardInfo: {padding: spacing.md},
  cardName: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.medium,
    marginBottom: spacing.xs,
  },
  cardPrice: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.bold,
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
    paddingTop: spacing.xl,
    gap: spacing.md,
  },
  empty: {
    alignItems: 'center',
    paddingTop: 80,
    gap: spacing.md,
  },
  emptyText: {fontSize: typography.size.md},
});
