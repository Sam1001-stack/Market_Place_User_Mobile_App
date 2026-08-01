import React, {useEffect, useRef} from 'react';
import {Animated, StyleSheet, View, type ViewStyle} from 'react-native';
import {useTheme} from '@shared/theme';
import {radii, spacing} from '@shared/theme/tokens';

type SkeletonBoxProps = {
  width?: number | string;
  height?: number;
  borderRadius?: number;
  style?: ViewStyle;
};

export const SkeletonBox: React.FC<SkeletonBoxProps> = ({
  width = '100%',
  height = 16,
  borderRadius = radii.sm,
  style,
}) => {
  const {theme} = useTheme();
  const opacity = useRef(new Animated.Value(0.4)).current;

  useEffect(() => {
    const anim = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.4,
          duration: 800,
          useNativeDriver: true,
        }),
      ]),
    );
    anim.start();
    return () => anim.stop();
  }, [opacity]);

  return (
    <Animated.View
      style={[
        {
          width: width as number,
          height,
          borderRadius,
          backgroundColor: theme.colors.skeleton,
          opacity,
        },
        style,
      ]}
    />
  );
};

export const SkeletonProductCard: React.FC = () => (
  <View style={skeletonStyles.card}>
    <SkeletonBox width={170} height={170} borderRadius={radii.lg} />
    <View style={skeletonStyles.cardBody}>
      <SkeletonBox width={100} height={10} />
      <SkeletonBox width={140} height={14} />
      <SkeletonBox width={70} height={12} />
      <SkeletonBox width={80} height={16} />
    </View>
  </View>
);

export const SkeletonHome: React.FC = () => (
  <View style={skeletonStyles.home}>
    <SkeletonBox width="100%" height={180} borderRadius={radii.xl} />
    <View style={skeletonStyles.sectionHeader}>
      <SkeletonBox width={120} height={18} />
      <SkeletonBox width={50} height={14} />
    </View>
    <View style={skeletonStyles.row}>
      <SkeletonProductCard />
      <SkeletonProductCard />
    </View>
    <View style={skeletonStyles.sectionHeader}>
      <SkeletonBox width={100} height={18} />
      <SkeletonBox width={50} height={14} />
    </View>
    <View style={skeletonStyles.categoryRow}>
      {Array.from({length: 4}).map((_, i) => (
        <View key={i} style={skeletonStyles.categoryItem}>
          <SkeletonBox width={60} height={60} borderRadius={radii.full} />
          <SkeletonBox width={50} height={10} />
        </View>
      ))}
    </View>
  </View>
);

const skeletonStyles = StyleSheet.create({
  card: {
    width: 170,
    borderRadius: radii.lg,
    overflow: 'hidden',
  },
  cardBody: {
    padding: spacing.md,
    gap: spacing.sm,
  },
  home: {
    padding: spacing.lg,
    gap: spacing.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  categoryRow: {
    flexDirection: 'row',
    gap: spacing.xl,
  },
  categoryItem: {
    alignItems: 'center',
    gap: spacing.sm,
  },
});
