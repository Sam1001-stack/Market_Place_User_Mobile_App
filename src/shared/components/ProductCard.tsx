import React from 'react';
import {Image, Pressable, StyleSheet, View} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import {useTheme} from '@shared/theme';
import {colors, radii, shadows, spacing, typography} from '@shared/theme/tokens';
import {discountPercent, formatCurrency} from '@shared/utils/format';
import {Text} from './Text';
import {RatingStars} from './RatingStars';
import {Badge} from './Badge';

type ProductCardProps = {
  image: string;
  name: string;
  price: number;
  compareAtPrice?: number;
  rating: number;
  vendorName?: string;
  wishlisted?: boolean;
  onPress?: () => void;
  onWishlistToggle?: () => void;
  currency?: string;
};

export const ProductCard: React.FC<ProductCardProps> = ({
  image,
  name,
  price,
  compareAtPrice,
  rating,
  vendorName,
  wishlisted = false,
  onPress,
  onWishlistToggle,
  currency = 'USD',
}) => {
  const {theme} = useTheme();
  const discount = compareAtPrice
    ? discountPercent(price, compareAtPrice)
    : 0;

  return (
    <Pressable
      onPress={onPress}
      style={({pressed}) => [
        styles.container,
        {backgroundColor: theme.colors.surface},
        ...Object.values(shadows.sm).filter(v => typeof v !== 'string')
          ? [shadows.sm]
          : [],
        pressed && styles.pressed,
      ]}>
      <View style={styles.imageWrapper}>
        <Image
          source={{uri: image}}
          style={styles.image}
          resizeMode="cover"
        />

        {discount > 0 && (
          <View style={styles.discountBadge}>
            <Badge label={`-${discount}%`} variant="accent" />
          </View>
        )}

        <Pressable
          onPress={onWishlistToggle}
          hitSlop={10}
          style={[
            styles.heartButton,
            {backgroundColor: theme.colors.surface},
          ]}>
          <Icon
            name="heart"
            size={18}
            color={wishlisted ? colors.accent[500] : theme.colors.textMuted}
            style={wishlisted ? {opacity: 1} : {opacity: 0.7}}
          />
        </Pressable>
      </View>

      <View style={styles.info}>
        {vendorName && (
          <Text
            variant="overline"
            color={theme.colors.textMuted}
            numberOfLines={1}>
            {vendorName}
          </Text>
        )}

        <Text variant="label" numberOfLines={2} style={styles.name}>
          {name}
        </Text>

        <RatingStars rating={rating} size={12} />

        <View style={styles.priceRow}>
          <Text
            variant="bodyBold"
            color={theme.colors.primary}
            style={styles.price}>
            {formatCurrency(price, currency)}
          </Text>
          {compareAtPrice && compareAtPrice > price && (
            <Text
              variant="caption"
              color={theme.colors.textMuted}
              style={styles.comparePrice}>
              {formatCurrency(compareAtPrice, currency)}
            </Text>
          )}
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: radii.lg,
    overflow: 'hidden',
    width: 170,
  },
  pressed: {
    opacity: 0.92,
  },
  imageWrapper: {
    position: 'relative',
    height: 170,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  discountBadge: {
    position: 'absolute',
    top: spacing.sm,
    left: spacing.sm,
  },
  heartButton: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    width: 32,
    height: 32,
    borderRadius: radii.full,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.sm,
  },
  info: {
    padding: spacing.md,
    gap: spacing.xs,
  },
  name: {
    minHeight: typography.size.sm * 2.4,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.xxs,
  },
  price: {},
  comparePrice: {
    textDecorationLine: 'line-through',
  },
});
