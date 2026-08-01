import React from 'react';
import {
  Text as RNText,
  type TextProps as RNTextProps,
  StyleSheet,
  type TextStyle,
} from 'react-native';
import {useTheme} from '@shared/theme';
import {typography} from '@shared/theme/tokens';

type Variant =
  | 'display'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'body'
  | 'bodyBold'
  | 'caption'
  | 'label'
  | 'overline';

type TextProps = RNTextProps & {
  variant?: Variant;
  color?: string;
  align?: TextStyle['textAlign'];
};

const variantStyles: Record<Variant, TextStyle> = {
  display: {
    fontSize: typography.size['4xl'],
    fontWeight: typography.weight.bold,
    lineHeight: typography.size['4xl'] * typography.lineHeight.tight,
  },
  h1: {
    fontSize: typography.size['3xl'],
    fontWeight: typography.weight.bold,
    lineHeight: typography.size['3xl'] * typography.lineHeight.tight,
  },
  h2: {
    fontSize: typography.size['2xl'],
    fontWeight: typography.weight.semibold,
    lineHeight: typography.size['2xl'] * typography.lineHeight.snug,
  },
  h3: {
    fontSize: typography.size.xl,
    fontWeight: typography.weight.semibold,
    lineHeight: typography.size.xl * typography.lineHeight.snug,
  },
  body: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.regular,
    lineHeight: typography.size.md * typography.lineHeight.normal,
  },
  bodyBold: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.semibold,
    lineHeight: typography.size.md * typography.lineHeight.normal,
  },
  caption: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.regular,
    lineHeight: typography.size.sm * typography.lineHeight.normal,
  },
  label: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.medium,
    lineHeight: typography.size.sm * typography.lineHeight.normal,
  },
  overline: {
    fontSize: typography.size.xs,
    fontWeight: typography.weight.semibold,
    lineHeight: typography.size.xs * typography.lineHeight.normal,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
  },
};

export const Text: React.FC<TextProps> = ({
  variant = 'body',
  color,
  align,
  style,
  ...rest
}) => {
  const {theme} = useTheme();

  return (
    <RNText
      style={[
        variantStyles[variant],
        {color: color ?? theme.colors.text},
        align ? {textAlign: align} : undefined,
        style,
      ]}
      {...rest}
    />
  );
};
