import React from 'react';
import {Pressable, StyleSheet, View} from 'react-native';
import {useTheme} from '@shared/theme';
import {spacing} from '@shared/theme/tokens';
import {Text} from './Text';

type SectionHeaderProps = {
  title: string;
  actionLabel?: string;
  onAction?: () => void;
};

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  actionLabel = 'See all',
  onAction,
}) => {
  const {theme} = useTheme();

  return (
    <View style={styles.container}>
      <Text variant="h3">{title}</Text>
      {onAction && (
        <Pressable onPress={onAction} hitSlop={8}>
          <Text variant="label" color={theme.colors.accent}>
            {actionLabel}
          </Text>
        </Pressable>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
});
