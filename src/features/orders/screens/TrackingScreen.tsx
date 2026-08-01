import React from 'react';
import {Pressable, ScrollView, StyleSheet, View} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {useQuery} from '@tanstack/react-query';
import {useTheme} from '@shared/theme';
import {colors, spacing, radii, typography, shadows} from '@shared/theme';
import {Text, SkeletonBox} from '@shared/components';
import {orderService} from '@core/api/services';
import {format} from 'date-fns';
import type {Order, TrackingEvent} from '@core/types';
import type {OrdersStackParamList} from '@app/navigation/types';

type Props = NativeStackScreenProps<OrdersStackParamList, 'Tracking'>;

export default function TrackingScreen({navigation, route}: Props) {
  const {theme} = useTheme();
  const insets = useSafeAreaInsets();
  const {orderId} = route.params;

  const {data: order, isLoading} = useQuery<Order | undefined>({
    queryKey: ['order', orderId],
    queryFn: () => orderService.getOrder(orderId),
  });

  const events: TrackingEvent[] = order?.trackingEvents ?? [];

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
          Track Order
        </Text>
        <View style={{width: 22}} />
      </View>

      {isLoading ? (
        <View style={{padding: spacing.xl, gap: spacing.lg}}>
          {Array.from({length: 5}).map((_, i) => (
            <SkeletonBox key={i} style={{width: '100%', height: 60, borderRadius: radii.md}} />
          ))}
        </View>
      ) : (
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}>
          {order?.trackingNumber && (
            <View
              style={[
                styles.trackingCard,
                {backgroundColor: theme.colors.surface},
              ]}>
              <Icon name="package" size={18} color={theme.colors.primary} />
              <View style={{flex: 1}}>
                <Text
                  style={[
                    styles.trackingLabel,
                    {color: theme.colors.textSecondary},
                  ]}>
                  Tracking Number
                </Text>
                <Text style={[styles.trackingNum, {color: theme.colors.text}]}>
                  {order.trackingNumber}
                </Text>
              </View>
              <Text
                style={[
                  styles.methodLabel,
                  {color: theme.colors.textSecondary},
                ]}>
                {order.shippingMethod}
              </Text>
            </View>
          )}

          {/* Timeline */}
          <View style={styles.timeline}>
            {events.map((event: TrackingEvent, idx: number) => {
              const isLast = idx === events.length - 1;
              const dotColor = event.completed
                ? colors.semantic.success
                : theme.colors.border;
              const lineColor = event.completed
                ? colors.semantic.success
                : theme.colors.border;

              return (
                <View key={event.id} style={styles.timelineItem}>
                  <View style={styles.timelineLeft}>
                    <View
                      style={[styles.dot, {backgroundColor: dotColor}]}>
                      {event.completed && (
                        <Icon
                          name="check"
                          size={10}
                          color={colors.neutral[0]}
                        />
                      )}
                    </View>
                    {!isLast && (
                      <View
                        style={[
                          styles.line,
                          {backgroundColor: lineColor},
                        ]}
                      />
                    )}
                  </View>
                  <View style={styles.timelineRight}>
                    <Text
                      style={[
                        styles.eventStatus,
                        {
                          color: event.completed
                            ? theme.colors.text
                            : theme.colors.textMuted,
                        },
                      ]}>
                      {event.status}
                    </Text>
                    <Text
                      style={[
                        styles.eventDesc,
                        {color: theme.colors.textSecondary},
                      ]}>
                      {event.description}
                    </Text>
                    {event.location && (
                      <View style={styles.locationRow}>
                        <Icon
                          name="map-pin"
                          size={12}
                          color={theme.colors.textMuted}
                        />
                        <Text
                          style={[
                            styles.locationText,
                            {color: theme.colors.textMuted},
                          ]}>
                          {event.location}
                        </Text>
                      </View>
                    )}
                    {event.timestamp ? (
                      <Text
                        style={[
                          styles.eventTime,
                          {color: theme.colors.textMuted},
                        ]}>
                        {format(
                          new Date(event.timestamp),
                          'MMM d, h:mm a',
                        )}
                      </Text>
                    ) : null}
                  </View>
                </View>
              );
            })}
          </View>
        </ScrollView>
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
  content: {
    paddingHorizontal: spacing.xl,
    paddingBottom: 100,
  },
  trackingCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.lg,
    borderRadius: radii.lg,
    marginBottom: spacing.xl,
    ...shadows.sm,
  },
  trackingLabel: {fontSize: typography.size.xs},
  trackingNum: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.semibold,
  },
  methodLabel: {fontSize: typography.size.sm},
  timeline: {paddingLeft: spacing.xs},
  timelineItem: {flexDirection: 'row', minHeight: 80},
  timelineLeft: {
    width: 28,
    alignItems: 'center',
  },
  dot: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  line: {
    width: 2,
    flex: 1,
    marginVertical: spacing.xs,
  },
  timelineRight: {
    flex: 1,
    paddingLeft: spacing.md,
    paddingBottom: spacing.xl,
  },
  eventStatus: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.semibold,
    marginBottom: spacing.xxs,
  },
  eventDesc: {fontSize: typography.size.sm},
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: spacing.xs,
  },
  locationText: {fontSize: typography.size.xs},
  eventTime: {fontSize: typography.size.xs, marginTop: spacing.xs},
});
