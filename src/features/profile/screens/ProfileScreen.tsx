import React from 'react';
import {Image, Pressable, ScrollView, StyleSheet, View} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {useTheme} from '@shared/theme';
import {colors, spacing, radii, typography, shadows} from '@shared/theme';
import {Text} from '@shared/components';
import {useAuthStore} from '@features/authentication/store/authStore';
import type {AccountStackParamList} from '@app/navigation/types';

type Props = NativeStackScreenProps<AccountStackParamList, 'Profile'>;

type MenuItem = {
  icon: string;
  label: string;
  screen?: keyof AccountStackParamList;
  danger?: boolean;
};

const MENU_ITEMS: MenuItem[] = [
  {icon: 'map-pin', label: 'Addresses', screen: 'Addresses'},
  {icon: 'briefcase', label: 'Wallet', screen: 'Wallet'},
  {icon: 'heart', label: 'Wishlist', screen: 'Wishlist'},
  {icon: 'bell', label: 'Notifications', screen: 'Notifications'},
  {icon: 'settings', label: 'Settings', screen: 'Settings'},
];

export default function ProfileScreen({navigation}: Props) {
  const {theme} = useTheme();
  const insets = useSafeAreaInsets();
  const user = useAuthStore(s => s.user);
  const logout = useAuthStore(s => s.logout);

  return (
    <ScrollView
      style={[
        styles.container,
        {backgroundColor: theme.colors.background, paddingTop: insets.top},
      ]}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{paddingBottom: 100}}>
      {/* Header */}
      <View style={styles.headerSection}>
        <Text style={[styles.screenTitle, {color: theme.colors.text}]}>
          Account
        </Text>
      </View>

      {/* Profile card */}
      <View
        style={[styles.profileCard, {backgroundColor: theme.colors.surface}]}>
        {user?.avatar ? (
          <Image source={{uri: user.avatar}} style={styles.avatar} />
        ) : (
          <View
            style={[
              styles.avatarPlaceholder,
              {backgroundColor: theme.colors.primaryMuted},
            ]}>
            <Icon name="user" size={28} color={theme.colors.primary} />
          </View>
        )}
        <View style={styles.profileInfo}>
          <Text style={[styles.userName, {color: theme.colors.text}]}>
            {user ? `${user.firstName} ${user.lastName}` : 'Guest'}
          </Text>
          <Text style={[styles.userEmail, {color: theme.colors.textSecondary}]}>
            {user?.email ?? '—'}
          </Text>
        </View>
        <Pressable hitSlop={8}>
          <Icon name="edit-2" size={18} color={theme.colors.textMuted} />
        </Pressable>
      </View>

      {/* Menu */}
      <View
        style={[styles.menuCard, {backgroundColor: theme.colors.surface}]}>
        {MENU_ITEMS.map((item, idx) => (
          <Pressable
            key={item.label}
            style={[
              styles.menuItem,
              idx < MENU_ITEMS.length - 1 && {
                borderBottomWidth: StyleSheet.hairlineWidth,
                borderBottomColor: theme.colors.border,
              },
            ]}
            onPress={() => {
              if (item.screen) {
                navigation.navigate(item.screen);
              }
            }}>
            <View
              style={[
                styles.menuIcon,
                {backgroundColor: theme.colors.surfaceMuted},
              ]}>
              <Icon
                name={item.icon}
                size={18}
                color={theme.colors.primary}
              />
            </View>
            <Text style={[styles.menuLabel, {color: theme.colors.text}]}>
              {item.label}
            </Text>
            <Icon
              name="chevron-right"
              size={18}
              color={theme.colors.textMuted}
            />
          </Pressable>
        ))}
      </View>

      {/* Logout */}
      <Pressable
        style={[styles.logoutBtn, {backgroundColor: theme.colors.surface}]}
        onPress={logout}>
        <Icon name="log-out" size={18} color={theme.colors.error} />
        <Text style={[styles.logoutText, {color: theme.colors.error}]}>
          Sign Out
        </Text>
      </Pressable>

      <Text style={[styles.version, {color: theme.colors.textMuted}]}>
        Vendora v1.0.0
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1},
  headerSection: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
  },
  screenTitle: {
    fontSize: typography.size.xl,
    fontWeight: typography.weight.bold,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: spacing.xl,
    padding: spacing.lg,
    borderRadius: radii.lg,
    marginBottom: spacing.xl,
    ...shadows.sm,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },
  avatarPlaceholder: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileInfo: {flex: 1, marginLeft: spacing.md},
  userName: {
    fontSize: typography.size.lg,
    fontWeight: typography.weight.semibold,
  },
  userEmail: {fontSize: typography.size.sm, marginTop: 2},
  menuCard: {
    marginHorizontal: spacing.xl,
    borderRadius: radii.lg,
    overflow: 'hidden',
    marginBottom: spacing.xl,
    ...shadows.sm,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.lg,
  },
  menuIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  menuLabel: {
    flex: 1,
    fontSize: typography.size.md,
    fontWeight: typography.weight.medium,
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    marginHorizontal: spacing.xl,
    height: 48,
    borderRadius: radii.lg,
    marginBottom: spacing.lg,
    ...shadows.sm,
  },
  logoutText: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.semibold,
  },
  version: {
    textAlign: 'center',
    fontSize: typography.size.xs,
  },
});
