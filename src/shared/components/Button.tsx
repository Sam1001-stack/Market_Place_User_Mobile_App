import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from 'react-native';
import {useTheme} from '@shared/theme';
import {colors, radii, spacing, typography} from '@shared/theme/tokens';

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'accent';
type Size = 'sm' | 'md' | 'lg';

type ButtonProps = {
  title?: string;
  children?: React.ReactNode;
  onPress?: () => void;
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
};

const HEIGHT: Record<Size, number> = {sm: 36, md: 46, lg: 54};
const FONT_SIZE: Record<Size, number> = {
  sm: typography.size.sm,
  md: typography.size.md,
  lg: typography.size.lg,
};
const HORIZ_PAD: Record<Size, number> = {
  sm: spacing.md,
  md: spacing.xl,
  lg: spacing['2xl'],
};

export const Button: React.FC<ButtonProps> = ({
  title,
  children,
  onPress,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  style,
}) => {
  const {theme} = useTheme();
  const isDisabled = disabled || loading;
  const hasCustomChildren = children != null && !title;

  const containerStyles: ViewStyle[] = [
    styles.base,
    {
      height: HEIGHT[size],
      paddingHorizontal: HORIZ_PAD[size],
      borderRadius: radii.md,
      opacity: isDisabled ? 0.5 : 1,
    },
  ];

  const textStyles: TextStyle[] = [
    styles.label,
    {
      fontSize: FONT_SIZE[size],
      fontWeight: typography.weight.semibold,
    },
  ];

  switch (variant) {
    case 'primary':
      containerStyles.push({backgroundColor: theme.colors.primary});
      textStyles.push({color: colors.neutral[0]});
      break;
    case 'secondary':
      containerStyles.push({backgroundColor: theme.colors.primaryMuted});
      textStyles.push({color: theme.colors.primary});
      break;
    case 'outline':
      containerStyles.push({
        backgroundColor: 'transparent',
        borderWidth: 1.5,
        borderColor: theme.colors.border,
      });
      textStyles.push({color: theme.colors.text});
      break;
    case 'ghost':
      containerStyles.push({backgroundColor: 'transparent'});
      textStyles.push({color: theme.colors.primary});
      break;
    case 'accent':
      containerStyles.push({backgroundColor: theme.colors.accent});
      textStyles.push({color: colors.neutral[0]});
      break;
  }

  if (fullWidth) {
    containerStyles.push(styles.fullWidth);
  }

  const spinnerColor =
    variant === 'primary' || variant === 'accent'
      ? colors.neutral[0]
      : theme.colors.primary;

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      style={({pressed}) => [
        ...containerStyles,
        pressed && !isDisabled && styles.pressed,
        style,
      ]}>
      {loading ? (
        <ActivityIndicator size="small" color={spinnerColor} />
      ) : hasCustomChildren ? (
        children
      ) : (
        <>
          {leftIcon}
          <Text style={textStyles}>{title}</Text>
          {rightIcon}
        </>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  label: {
    textAlign: 'center',
  },
  fullWidth: {
    width: '100%',
  },
  pressed: {
    opacity: 0.8,
  },
});
