import React from 'react';
import {StyleSheet, View} from 'react-native';
import {useTheme} from '@shared/theme';
import {colors, radii, spacing, typography} from '@shared/theme/tokens';
import {Text} from './Text';

type BadgeVariant = 'primary' | 'accent' | 'success' | 'warning' | 'error' | 'neutral';

type BadgeProps = {
  label: string;
  variant?: BadgeVariant;
  size?: 'sm' | 'md';
};

const BG: Record<BadgeVariant, {bg: string; fg: string}> = {
  primary: {bg: colors.brand[800], fg: colors.neutral[0]},
  accent: {bg: colors.accent[500], fg: colors.neutral[0]},
  success: {bg: colors.semantic.successSoft, fg: colors.semantic.success},
  warning: {bg: colors.semantic.warningSoft, fg: colors.semantic.warning},
  error: {bg: colors.semantic.errorSoft, fg: colors.semantic.error},
  neutral: {bg: colors.neutral[200], fg: colors.neutral[700]},
};

export const Badge: React.FC<BadgeProps> = ({
  label,
  variant = 'primary',
  size = 'sm',
}) => {
  const {bg, fg} = BG[variant];
  const isMd = size === 'md';

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: bg,
          paddingHorizontal: isMd ? spacing.md : spacing.sm,
          paddingVertical: isMd ? spacing.xs : spacing.xxs,
        },
      ]}>
      <Text
        variant="caption"
        color={fg}
        style={{
          fontSize: isMd ? typography.size.sm : typography.size.xs,
          fontWeight: typography.weight.semibold,
        }}>
        {label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: radii.sm,
    alignSelf: 'flex-start',
  },
});
