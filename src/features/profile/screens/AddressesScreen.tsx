import React from 'react';
import {FlatList, Pressable, StyleSheet, View} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {useTheme} from '@shared/theme';
import {colors, spacing, radii, typography, shadows} from '@shared/theme';
import {Text} from '@shared/components';
import {mockAddresses} from '@data/mockData';
import type {Address} from '@core/types';
import type {AccountStackParamList} from '@app/navigation/types';

type Props = NativeStackScreenProps<AccountStackParamList, 'Addresses'>;

export default function AddressesScreen({navigation}: Props) {
  const {theme} = useTheme();
  const insets = useSafeAreaInsets();

  const renderAddress = ({item}: {item: Address}) => (
    <View
      style={[styles.card, {backgroundColor: theme.colors.surface}]}>
      <View style={styles.cardHeader}>
        <View style={styles.labelRow}>
          <Icon name="map-pin" size={16} color={theme.colors.primary} />
          <Text style={[styles.label, {color: theme.colors.text}]}>
            {item.label}
          </Text>
          {item.isDefault && (
            <View
              style={[
                styles.defaultBadge,
                {backgroundColor: theme.colors.primaryMuted},
              ]}>
              <Text
                style={[styles.defaultText, {color: theme.colors.primary}]}>
                Default
              </Text>
            </View>
          )}
        </View>
        <Pressable hitSlop={8}>
          <Icon name="edit-2" size={16} color={theme.colors.textMuted} />
        </Pressable>
      </View>
      <Text style={[styles.fullName, {color: theme.colors.text}]}>
        {item.fullName}
      </Text>
      <Text style={[styles.line, {color: theme.colors.textSecondary}]}>
        {item.line1}
        {item.line2 ? `, ${item.line2}` : ''}
      </Text>
      <Text style={[styles.line, {color: theme.colors.textSecondary}]}>
        {item.city}, {item.state} {item.postalCode}
      </Text>
      <Text style={[styles.line, {color: theme.colors.textSecondary}]}>
        {item.country}
      </Text>
      <Text style={[styles.phone, {color: theme.colors.textMuted}]}>
        {item.phone}
      </Text>
    </View>
  );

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
          My Addresses
        </Text>
        <Pressable hitSlop={8}>
          <Icon name="plus" size={22} color={theme.colors.primary} />
        </Pressable>
      </View>

      <FlatList
        data={mockAddresses}
        keyExtractor={a => a.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={renderAddress}
      />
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
  card: {
    padding: spacing.lg,
    borderRadius: radii.lg,
    marginBottom: spacing.md,
    ...shadows.sm,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  label: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.semibold,
  },
  defaultBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: radii.sm,
  },
  defaultText: {
    fontSize: typography.size.xs,
    fontWeight: typography.weight.medium,
  },
  fullName: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.medium,
    marginBottom: spacing.xs,
  },
  line: {fontSize: typography.size.sm, lineHeight: 20},
  phone: {
    fontSize: typography.size.sm,
    marginTop: spacing.sm,
  },
});
