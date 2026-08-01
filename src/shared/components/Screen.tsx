import React from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  View,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Feather';
import {useTheme} from '@shared/theme';
import {spacing} from '@shared/theme/tokens';
import {Text} from './Text';
import {IconButton} from './IconButton';

type ScreenProps = {
  children: React.ReactNode;
  scroll?: boolean;
  title?: string;
  onBack?: () => void;
  rightAction?: React.ReactNode;
  padded?: boolean;
};

export const Screen: React.FC<ScreenProps> = ({
  children,
  scroll = false,
  title,
  onBack,
  rightAction,
  padded = false,
}) => {
  const {theme, isDark} = useTheme();

  const hasHeader = !!title || !!onBack || !!rightAction;

  const content = (
    <>
      {hasHeader && (
        <View style={styles.header}>
          {onBack ? (
            <IconButton
              icon={
                <Icon
                  name="arrow-left"
                  size={22}
                  color={theme.colors.text}
                />
              }
              onPress={onBack}
              size={40}
            />
          ) : (
            <View style={styles.placeholder} />
          )}

          {title ? (
            <Text variant="h3" numberOfLines={1} style={styles.title}>
              {title}
            </Text>
          ) : (
            <View style={styles.titleSpacer} />
          )}

          {rightAction ?? <View style={styles.placeholder} />}
        </View>
      )}

      <View style={padded ? styles.padded : styles.flex}>{children}</View>
    </>
  );

  return (
    <SafeAreaView
      edges={['top', 'left', 'right']}
      style={[styles.safe, {backgroundColor: theme.colors.background}]}>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={theme.colors.background}
      />
      {scroll ? (
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled">
          {content}
        </ScrollView>
      ) : (
        content
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    minHeight: 52,
  },
  placeholder: {
    width: 40,
  },
  title: {
    flex: 1,
    textAlign: 'center',
  },
  titleSpacer: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  padded: {
    flex: 1,
    paddingHorizontal: spacing.lg,
  },
  scrollContent: {
    flexGrow: 1,
  },
});
