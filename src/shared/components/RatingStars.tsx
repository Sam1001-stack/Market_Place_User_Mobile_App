import React from 'react';
import {StyleSheet, View} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {colors, spacing} from '@shared/theme/tokens';

type RatingStarsProps = {
  rating: number;
  size?: number;
  maxStars?: number;
  color?: string;
};

export const RatingStars: React.FC<RatingStarsProps> = ({
  rating,
  size = 14,
  maxStars = 5,
  color = colors.accent[500],
}) => {
  const stars = [];
  const rounded = Math.round(rating * 2) / 2;

  for (let i = 1; i <= maxStars; i++) {
    if (i <= rounded) {
      stars.push(
        <Icon key={i} name="star" size={size} color={color} />,
      );
    } else if (i - 0.5 === rounded) {
      stars.push(
        <Icon key={i} name="star-half-full" size={size} color={color} />,
      );
    } else {
      stars.push(
        <Icon
          key={i}
          name="star-outline"
          size={size}
          color={colors.neutral[300]}
        />,
      );
    }
  }

  return <View style={styles.row}>{stars}</View>;
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xxs,
  },
});
