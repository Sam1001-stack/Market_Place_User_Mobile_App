import React from 'react';
import {FlatList, Pressable, StyleSheet, View} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {useQuery} from '@tanstack/react-query';
import {useTheme} from '@shared/theme';
import {colors, spacing, radii, typography, shadows} from '@shared/theme';
import {Text, SkeletonBox} from '@shared/components';
import {walletService} from '@core/api/services';
import {format} from 'date-fns';
import type {WalletTransaction} from '@core/types';
import type {AccountStackParamList} from '@app/navigation/types';

type Props = NativeStackScreenProps<AccountStackParamList, 'Wallet'>;

const TX_ICON: Record<string, {name: string; color: string}> = {
  credit: {name: 'arrow-down-circle', color: colors.semantic.success},
  debit: {name: 'arrow-up-circle', color: colors.semantic.error},
  refund: {name: 'rotate-ccw', color: colors.semantic.info},
  reward: {name: 'gift', color: colors.accent[500]},
};

export default function WalletScreen({navigation}: Props) {
  const {theme} = useTheme();
  const insets = useSafeAreaInsets();

  const {data: wallet, isLoading} = useQuery({
    queryKey: ['wallet'],
    queryFn: walletService.getWallet,
  });

  const renderTx = ({item}: {item: WalletTransaction}) => {
    const icon = TX_ICON[item.type] ?? TX_ICON.credit;
    const isPositive = item.type !== 'debit';
    return (
      <View
        style={[styles.txRow, {borderBottomColor: theme.colors.border}]}>
        <View
          style={[
            styles.txIcon,
            {backgroundColor: theme.colors.surfaceMuted},
          ]}>
          <Icon name={icon.name} size={18} color={icon.color} />
        </View>
        <View style={{flex: 1}}>
          <Text style={[styles.txDesc, {color: theme.colors.text}]}>
            {item.description}
          </Text>
          <Text style={[styles.txDate, {color: theme.colors.textMuted}]}>
            {format(new Date(item.createdAt), 'MMM d, yyyy')}
          </Text>
        </View>
        <Text
          style={[
            styles.txAmount,
            {color: isPositive ? colors.semantic.success : theme.colors.text},
          ]}>
          {isPositive ? '+' : '-'}${item.amount.toFixed(2)}
        </Text>
      </View>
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
          Wallet
        </Text>
        <View style={{width: 22}} />
      </View>

      {isLoading ? (
        <View style={{padding: spacing.xl, gap: spacing.md}}>
          <SkeletonBox style={{width: '100%', height: 160, borderRadius: radii.xl}} />
          <SkeletonBox style={{width: '100%', height: 200, borderRadius: radii.lg}} />
        </View>
      ) : wallet ? (
        <>
          {/* Balance Card */}
          <View
            style={[styles.balanceCard, {backgroundColor: theme.colors.primary}]}>
            <Text style={styles.balanceLabel}>Available Balance</Text>
            <Text style={styles.balanceValue}>
              ${wallet.balance.toFixed(2)}
            </Text>
            <View style={styles.pointsRow}>
              <Icon name="award" size={16} color="rgba(255,255,255,0.8)" />
              <Text style={styles.pointsText}>
                {wallet.rewardPoints.toLocaleString()} reward points
              </Text>
            </View>
          </View>

          {/* Transactions */}
          <Text
            style={[
              styles.txTitle,
              {color: theme.colors.text},
            ]}>
            Transactions
          </Text>
          <FlatList
            data={wallet.transactions}
            keyExtractor={t => t.id}
            contentContainerStyle={styles.txList}
            showsVerticalScrollIndicator={false}
            renderItem={renderTx}
            ListEmptyComponent={
              <Text
                style={[styles.emptyText, {color: theme.colors.textMuted}]}>
                No transactions yet
              </Text>
            }
          />
        </>
      ) : null}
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
  balanceCard: {
    marginHorizontal: spacing.xl,
    padding: spacing.xl,
    borderRadius: radii.xl,
    marginBottom: spacing.xl,
    ...shadows.md,
  },
  balanceLabel: {
    fontSize: typography.size.sm,
    color: 'rgba(255,255,255,0.7)',
    marginBottom: spacing.xs,
  },
  balanceValue: {
    fontSize: typography.size['4xl'],
    fontWeight: typography.weight.extrabold,
    color: colors.neutral[0],
  },
  pointsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  pointsText: {
    fontSize: typography.size.sm,
    color: 'rgba(255,255,255,0.8)',
  },
  txTitle: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.semibold,
    paddingHorizontal: spacing.xl,
    marginBottom: spacing.md,
  },
  txList: {paddingHorizontal: spacing.xl, paddingBottom: 100},
  txRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.lg,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  txIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  txDesc: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.medium,
  },
  txDate: {fontSize: typography.size.xs, marginTop: 2},
  txAmount: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.semibold,
  },
  emptyText: {
    textAlign: 'center',
    fontSize: typography.size.md,
    paddingTop: spacing['3xl'],
  },
});
