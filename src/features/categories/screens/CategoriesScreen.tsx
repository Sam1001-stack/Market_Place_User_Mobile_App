import React from 'react';
import {
  Dimensions,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {useQuery} from '@tanstack/react-query';
import {useTheme} from '@shared/theme';
import {spacing, radii, typography, shadows} from '@shared/theme';
import {Text, SkeletonBox} from '@shared/components';
import {categoryService} from '@core/api/services';
import type {Category} from '@core/types';
import type {CategoriesStackParamList} from '@app/navigation/types';

type Props = NativeStackScreenProps<CategoriesStackParamList, 'Categories'>;
const {width: SCREEN_W} = Dimensions.get('window');
const CARD_W = (SCREEN_W - spacing.xl * 2 - spacing.md) / 2;

const iconMap: Record<string, string> = {
  laptop: 'monitor',
  mobile: 'smartphone',
  headphones: 'headphones',
  shirt: 'tag',
  male: 'user',
  female: 'user',
  watch: 'watch',
  home: 'home',
  'football-ball': 'activity',
  spa: 'heart',
  'shopping-basket': 'shopping-bag',
  child: 'smile',
  car: 'truck',
};

export default function CategoriesScreen({navigation}: Props) {
  const {theme} = useTheme();
  const insets = useSafeAreaInsets();

  const {data: categories, isLoading} = useQuery({
    queryKey: ['categories'],
    queryFn: categoryService.getCategories,
  });

  const renderItem = ({item}: {item: Category}) => (
    <Pressable
      style={[styles.card, {backgroundColor: theme.colors.surface}]}
      onPress={() =>
        navigation.navigate('ProductList', {
          categoryId: item.id,
          title: item.name,
        })
      }>
      {item.image ? (
        <Image source={{uri: item.image}} style={styles.cardImage} />
      ) : (
        <View
          style={[
            styles.cardImagePlaceholder,
            {backgroundColor: theme.colors.primaryMuted},
          ]}>
          <Icon
            name={iconMap[item.icon] || 'grid'}
            size={32}
            color={theme.colors.primary}
          />
        </View>
      )}
      <View style={styles.cardContent}>
        <Text style={[styles.cardName, {color: theme.colors.text}]}>
          {item.name}
        </Text>
        <Text style={[styles.cardCount, {color: theme.colors.textSecondary}]}>
          {item.productCount.toLocaleString()} products
        </Text>
      </View>
      {item.children && item.children.length > 0 && (
        <View style={styles.subsRow}>
          {item.children.slice(0, 3).map(sub => (
            <Pressable
              key={sub.id}
              style={[
                styles.subChip,
                {backgroundColor: theme.colors.surfaceMuted},
              ]}
              onPress={() =>
                navigation.navigate('ProductList', {
                  categoryId: sub.id,
                  title: sub.name,
                })
              }>
              <Text
                style={[
                  styles.subText,
                  {color: theme.colors.textSecondary},
                ]}
                numberOfLines={1}>
                {sub.name}
              </Text>
            </Pressable>
          ))}
        </View>
      )}
    </Pressable>
  );

  return (
    <View
      style={[
        styles.container,
        {backgroundColor: theme.colors.background, paddingTop: insets.top},
      ]}>
      <View style={styles.header}>
        <Text style={[styles.title, {color: theme.colors.text}]}>
          Categories
        </Text>
      </View>

      {isLoading ? (
        <View style={styles.skeletonGrid}>
          {Array.from({length: 6}).map((_, i) => (
            <View key={i} style={{width: CARD_W}}>
              <SkeletonBox style={{width: '100%', height: 180, borderRadius: radii.lg}} />
            </View>
          ))}
        </View>
      ) : (
        <FlatList
          data={categories}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.grid}
          showsVerticalScrollIndicator={false}
          keyExtractor={c => c.id}
          renderItem={renderItem}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1},
  header: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
  },
  title: {
    fontSize: typography.size.xl,
    fontWeight: typography.weight.bold,
  },
  grid: {paddingHorizontal: spacing.xl, paddingBottom: 100},
  row: {gap: spacing.md, marginBottom: spacing.md},
  card: {
    width: CARD_W,
    borderRadius: radii.lg,
    overflow: 'hidden',
    ...shadows.sm,
  },
  cardImage: {width: '100%', height: 100, resizeMode: 'cover'},
  cardImagePlaceholder: {
    width: '100%',
    height: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardContent: {padding: spacing.md},
  cardName: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.semibold,
  },
  cardCount: {
    fontSize: typography.size.xs,
    marginTop: spacing.xxs,
  },
  subsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
  },
  subChip: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radii.sm,
  },
  subText: {fontSize: typography.size.xs},
  skeletonGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: spacing.xl,
    gap: spacing.md,
  },
});
