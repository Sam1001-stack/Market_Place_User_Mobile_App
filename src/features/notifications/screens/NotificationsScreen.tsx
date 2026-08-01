import React from 'react';
import {FlatList, Pressable, StyleSheet, View} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {useQuery, useQueryClient} from '@tanstack/react-query';
import {useTheme} from '@shared/theme';
import {colors, spacing, radii, typography, shadows} from '@shared/theme';
import {Text, EmptyState, SkeletonBox} from '@shared/components';
import {notificationService} from '@core/api/services';
import {format} from 'date-fns';
import type {AppNotification} from '@core/types';
import type {AccountStackParamList} from '@app/navigation/types';

type Props = NativeStackScreenProps<AccountStackParamList, 'Notifications'>;

const TYPE_ICON: Record<string, {name: string; color: string}> = {
  order: {name: 'package', color: colors.brand[800]},
  promo: {name: 'tag', color: colors.accent[500]},
  wallet: {name: 'credit-card', color: colors.semantic.success},
  account: {name: 'shield', color: colors.semantic.info},
};

export default function NotificationsScreen({navigation}: Props) {
  const {theme} = useTheme();
  const insets = useSafeAreaInsets();
  const qc = useQueryClient();

  const {data: notifications, isLoading} = useQuery<AppNotification[]>({
    queryKey: ['notifications'],
    queryFn: () => notificationService.getNotifications(),
  });

  const onMarkRead = async (id: string) => {
    await notificationService.markRead(id);
    qc.invalidateQueries({queryKey: ['notifications']});
  };

  const grouped: Record<string, AppNotification[]> = {};
  for (const n of notifications ?? []) {
    const day = format(new Date(n.createdAt), 'MMM d, yyyy');
    if (!grouped[day]) {
      grouped[day] = [];
    }
    grouped[day].push(n);
  }

  const sections = Object.entries(grouped) as [string, AppNotification[]][];

  const renderNotification = (item: AppNotification) => {
    const icon = TYPE_ICON[item.type] ?? TYPE_ICON.account;
    return (
      <Pressable
        key={item.id}
        style={[
          styles.notifCard,
          {
            backgroundColor: item.read
              ? theme.colors.surface
              : theme.colors.primaryMuted,
          },
        ]}
        onPress={() => {
          if (!item.read) {
            onMarkRead(item.id);
          }
        }}>
        <View
          style={[
            styles.iconCircle,
            {backgroundColor: theme.colors.surfaceMuted},
          ]}>
          <Icon name={icon.name} size={18} color={icon.color} />
        </View>
        <View style={{flex: 1}}>
          <Text style={[styles.notifTitle, {color: theme.colors.text}]}>
            {item.title}
          </Text>
          <Text
            style={[styles.notifBody, {color: theme.colors.textSecondary}]}
            numberOfLines={2}>
            {item.body}
          </Text>
          <Text style={[styles.notifTime, {color: theme.colors.textMuted}]}>
            {format(new Date(item.createdAt), 'h:mm a')}
          </Text>
        </View>
        {!item.read && <View style={styles.unreadDot} />}
      </Pressable>
    );
  };

  return (
    <View
      style={[
        styles.container,
        {backgroundColor: theme.colors.background, paddingTop: insets.top},
      ]}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} hitSlop={8}>
          <Icon name="arrow-left" size={22} color={theme.colors.text} />
        </Pressable>
        <Text style={[styles.title, {color: theme.colors.text}]}>
          Notifications
        </Text>
        <View style={{width: 22}} />
      </View>

      {isLoading ? (
        <View style={{padding: spacing.xl, gap: spacing.md}}>
          {Array.from({length: 4}).map((_, i) => (
            <SkeletonBox
              key={i}
              style={{width: '100%', height: 80, borderRadius: radii.lg}}
            />
          ))}
        </View>
      ) : sections.length === 0 ? (
        <EmptyState
          icon="bell-off"
          title="No notifications"
          subtitle="You're all caught up!"
        />
      ) : (
        <FlatList
          data={sections}
          keyExtractor={([day]) => day}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          renderItem={({item: [day, items]}) => (
            <View>
              <Text
                style={[
                  styles.dayHeader,
                  {color: theme.colors.textMuted},
                ]}>
                {day}
              </Text>
              {items.map(renderNotification)}
            </View>
          )}
        />
      )}
    </View>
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
  list: {paddingHorizontal: spacing.xl, paddingBottom: 100},
  dayHeader: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.semibold,
    marginBottom: spacing.md,
    marginTop: spacing.lg,
  },
  notifCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
    padding: spacing.lg,
    borderRadius: radii.lg,
    marginBottom: spacing.sm,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notifTitle: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.semibold,
    marginBottom: spacing.xxs,
  },
  notifBody: {
    fontSize: typography.size.sm,
    lineHeight: typography.size.sm * typography.lineHeight.relaxed,
  },
  notifTime: {fontSize: typography.size.xs, marginTop: spacing.xs},
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.accent[500],
    marginTop: spacing.xs,
  },
});
