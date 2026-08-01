import React from 'react';
import {Pressable, StyleSheet, type ViewStyle} from 'react-native';
import {useTheme} from '@shared/theme';
import {radii, spacing} from '@shared/theme/tokens';

type IconButtonProps = {
  icon: React.ReactNode;
  onPress?: () => void;
  size?: number;
  disabled?: boolean;
  style?: ViewStyle;
  variant?: 'default' | 'filled' | 'outline';
};

export const IconButton: React.FC<IconButtonProps> = ({
  icon,
  onPress,
  size = 42,
  disabled = false,
  style,
  variant = 'default',
}) => {
  const {theme} = useTheme();

  const variantStyle: ViewStyle =
    variant === 'filled'
      ? {backgroundColor: theme.colors.primaryMuted}
      : variant === 'outline'
        ? {
            backgroundColor: 'transparent',
            borderWidth: 1.5,
            borderColor: theme.colors.border,
          }
        : {backgroundColor: 'transparent'};

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      hitSlop={8}
      style={({pressed}) => [
        styles.base,
        {width: size, height: size, borderRadius: radii.full},
        variantStyle,
        disabled && styles.disabled,
        pressed && styles.pressed,
        style,
      ]}>
      {icon}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabled: {
    opacity: 0.4,
  },
  pressed: {
    opacity: 0.7,
  },
});
