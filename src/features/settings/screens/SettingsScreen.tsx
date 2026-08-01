import React, {useState} from 'react';
import {Alert, Pressable, ScrollView, StyleSheet, Switch, View} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {useTheme} from '@shared/theme';
import {colors, spacing, radii, typography, shadows} from '@shared/theme';
import {Text} from '@shared/components';
import type {AccountStackParamList} from '@app/navigation/types';

type Props = NativeStackScreenProps<AccountStackParamList, 'Settings'>;

export default function SettingsScreen({navigation}: Props) {
  const {theme, isDark, toggleTheme} = useTheme();
  const insets = useSafeAreaInsets();
  const [pushEnabled, setPushEnabled] = useState(true);
  const [emailEnabled, setEmailEnabled] = useState(true);

  const onClearCache = () => {
    Alert.alert(
      'Clear Cache',
      'This will clear temporary data. Your account and orders are not affected.',
      [
        {text: 'Cancel', style: 'cancel'},
        {text: 'Clear', style: 'destructive', onPress: () => {}},
      ],
    );
  };

  const Section = ({
    title,
    children,
  }: {
    title: string;
    children: React.ReactNode;
  }) => (
    <View style={styles.section}>
      <Text
        style={[styles.sectionTitle, {color: theme.colors.textMuted}]}>
        {title}
      </Text>
      <View
        style={[styles.sectionCard, {backgroundColor: theme.colors.surface}]}>
        {children}
      </View>
    </View>
  );

  const SettingRow = ({
    icon,
    label,
    right,
    onPress,
    isLast,
  }: {
    icon: string;
    label: string;
    right?: React.ReactNode;
    onPress?: () => void;
    isLast?: boolean;
  }) => (
    <Pressable
      style={[
        styles.row,
        !isLast && {
          borderBottomWidth: StyleSheet.hairlineWidth,
          borderBottomColor: theme.colors.border,
        },
      ]}
      onPress={onPress}
      disabled={!onPress}>
      <Icon name={icon} size={18} color={theme.colors.textSecondary} />
      <Text style={[styles.rowLabel, {color: theme.colors.text}]}>
        {label}
      </Text>
      {right ?? (
        <Icon
          name="chevron-right"
          size={18}
          color={theme.colors.textMuted}
        />
      )}
    </Pressable>
  );

  return (
    <ScrollView
      style={[
        styles.container,
        {backgroundColor: theme.colors.background, paddingTop: insets.top},
      ]}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{paddingBottom: 100}}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} hitSlop={8}>
          <Icon name="arrow-left" size={22} color={theme.colors.text} />
        </Pressable>
        <Text style={[styles.title, {color: theme.colors.text}]}>
          Settings
        </Text>
        <View style={{width: 22}} />
      </View>

      <Section title="APPEARANCE">
        <SettingRow
          icon={isDark ? 'moon' : 'sun'}
          label="Dark Mode"
          right={
            <Switch
              value={isDark}
              onValueChange={toggleTheme}
              trackColor={{
                false: theme.colors.border,
                true: theme.colors.primary,
              }}
              thumbColor={colors.neutral[0]}
            />
          }
          isLast
        />
      </Section>

      <Section title="LANGUAGE & CURRENCY">
        <SettingRow
          icon="globe"
          label="Language"
          right={
            <Text style={[styles.valueText, {color: theme.colors.textSecondary}]}>
              English
            </Text>
          }
        />
        <SettingRow
          icon="dollar-sign"
          label="Currency"
          right={
            <Text style={[styles.valueText, {color: theme.colors.textSecondary}]}>
              USD
            </Text>
          }
          isLast
        />
      </Section>

      <Section title="NOTIFICATIONS">
        <SettingRow
          icon="bell"
          label="Push Notifications"
          right={
            <Switch
              value={pushEnabled}
              onValueChange={setPushEnabled}
              trackColor={{
                false: theme.colors.border,
                true: theme.colors.primary,
              }}
              thumbColor={colors.neutral[0]}
            />
          }
        />
        <SettingRow
          icon="mail"
          label="Email Notifications"
          right={
            <Switch
              value={emailEnabled}
              onValueChange={setEmailEnabled}
              trackColor={{
                false: theme.colors.border,
                true: theme.colors.primary,
              }}
              thumbColor={colors.neutral[0]}
            />
          }
          isLast
        />
      </Section>

      <Section title="DATA">
        <SettingRow
          icon="trash-2"
          label="Clear Cache"
          onPress={onClearCache}
          isLast
        />
      </Section>

      <Section title="ABOUT">
        <SettingRow
          icon="info"
          label="Version"
          right={
            <Text style={[styles.valueText, {color: theme.colors.textMuted}]}>
              1.0.0
            </Text>
          }
        />
        <SettingRow
          icon="file-text"
          label="Terms of Service"
          onPress={() => {}}
        />
        <SettingRow
          icon="shield"
          label="Privacy Policy"
          onPress={() => {}}
          isLast
        />
      </Section>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1},
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
  },
  title: {
    fontSize: typography.size.lg,
    fontWeight: typography.weight.semibold,
  },
  section: {
    paddingHorizontal: spacing.xl,
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    fontSize: typography.size.xs,
    fontWeight: typography.weight.semibold,
    letterSpacing: 0.8,
    marginBottom: spacing.sm,
  },
  sectionCard: {
    borderRadius: radii.lg,
    overflow: 'hidden',
    ...shadows.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
  },
  rowLabel: {
    flex: 1,
    fontSize: typography.size.md,
    fontWeight: typography.weight.regular,
  },
  valueText: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.medium,
  },
});
