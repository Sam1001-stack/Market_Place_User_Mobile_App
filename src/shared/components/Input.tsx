import React, {useState} from 'react';
import {
  Pressable,
  StyleSheet,
  TextInput,
  type TextInputProps,
  View,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import {useTheme} from '@shared/theme';
import {radii, spacing, typography} from '@shared/theme/tokens';
import {Text} from './Text';

type InputProps = TextInputProps & {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  secureTextEntry?: boolean;
};

export const Input: React.FC<InputProps> = ({
  label,
  error,
  leftIcon,
  secureTextEntry,
  style,
  ...rest
}) => {
  const {theme} = useTheme();
  const [hidden, setHidden] = useState(secureTextEntry ?? false);
  const [focused, setFocused] = useState(false);

  const borderColor = error
    ? theme.colors.error
    : focused
      ? theme.colors.primary
      : theme.colors.border;

  return (
    <View style={styles.wrapper}>
      {label && (
        <Text variant="label" style={styles.label}>
          {label}
        </Text>
      )}

      <View
        style={[
          styles.container,
          {
            backgroundColor: theme.colors.surface,
            borderColor,
          },
        ]}>
        {leftIcon && <View style={styles.iconLeft}>{leftIcon}</View>}

        <TextInput
          style={[
            styles.input,
            {color: theme.colors.text},
            leftIcon ? {paddingLeft: 0} : undefined,
            style,
          ]}
          placeholderTextColor={theme.colors.textMuted}
          secureTextEntry={hidden}
          onFocus={e => {
            setFocused(true);
            rest.onFocus?.(e);
          }}
          onBlur={e => {
            setFocused(false);
            rest.onBlur?.(e);
          }}
          {...rest}
        />

        {secureTextEntry && (
          <Pressable
            onPress={() => setHidden(prev => !prev)}
            hitSlop={8}
            style={styles.toggle}>
            <Icon
              name={hidden ? 'eye' : 'eye-off'}
              size={20}
              color={theme.colors.textMuted}
            />
          </Pressable>
        )}
      </View>

      {error && (
        <Text variant="caption" color={theme.colors.error} style={styles.error}>
          {error}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.xs,
  },
  label: {
    marginBottom: spacing.xxs,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderRadius: radii.md,
    paddingHorizontal: spacing.lg,
    minHeight: 50,
  },
  iconLeft: {
    marginRight: spacing.sm,
  },
  input: {
    flex: 1,
    fontSize: typography.size.md,
    paddingVertical: spacing.md,
  },
  toggle: {
    marginLeft: spacing.sm,
  },
  error: {
    marginTop: spacing.xxs,
  },
});
