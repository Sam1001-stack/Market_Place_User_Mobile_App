import React from 'react';
import {StyleSheet, View} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import {useTheme} from '@shared/theme';
import {radii, spacing} from '@shared/theme/tokens';
import {Text} from './Text';
import {Button} from './Button';

type EmptyStateProps = {
  icon: string;
  title: string;
  message?: string;
  subtitle?: string;
  actionTitle?: string;
  onAction?: () => void;
};

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  message,
  subtitle,
  actionTitle,
  onAction,
}) => {
  const {theme} = useTheme();
  const body = message ?? subtitle ?? '';

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.iconCircle,
          {backgroundColor: theme.colors.primaryMuted},
        ]}>
        <Icon name={icon as any} size={36} color={theme.colors.primary} />
      </View>
      <Text variant="h3" align="center">
        {title}
      </Text>
      {!!body && (
        <Text
          variant="body"
          color={theme.colors.textSecondary}
          align="center"
          style={styles.message}>
          {body}
        </Text>
      )}
      {actionTitle && onAction && (
        <Button
          title={actionTitle}
          onPress={onAction}
          variant="primary"
          size="md"
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: spacing['5xl'],
    paddingHorizontal: spacing['3xl'],
    gap: spacing.md,
  },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: radii.full,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  message: {
    maxWidth: 260,
  },
});
