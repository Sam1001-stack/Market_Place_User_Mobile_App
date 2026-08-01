import React, {useCallback, useEffect, useState} from 'react';
import {
  Dimensions,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  TextInput,
  View,
  Modal,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {useQuery} from '@tanstack/react-query';
import {useTheme} from '@shared/theme';
import {colors, spacing, radii, typography, shadows} from '@shared/theme';
import {Text} from '@shared/components';
import {productService} from '@core/api/services';
import {searchSuggestions} from '@data/mockData';
import type {Product, SearchFilters} from '@core/types';
import type {HomeStackParamList} from '@app/navigation/types';

type Props = NativeStackScreenProps<HomeStackParamList, 'Search'>;
const {width: SCREEN_W} = Dimensions.get('window');
const CARD_W = (SCREEN_W - spacing.xl * 2 - spacing.md) / 2;
const RECENT_KEY = 'vendora_recent_searches';

const SORT_OPTIONS: {label: string; value: SearchFilters['sortBy']}[] = [
  {label: 'Popular', value: 'popular'},
  {label: 'Latest', value: 'latest'},
  {label: 'Price: Low → High', value: 'price_asc'},
  {label: 'Price: High → Low', value: 'price_desc'},
  {label: 'Top Rated', value: 'rating'},
];

export default function SearchScreen({navigation}: Props) {
  const {theme} = useTheme();
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');
  const [recent, setRecent] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<SearchFilters['sortBy']>('popular');
  const [filterOpen, setFilterOpen] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(RECENT_KEY).then(raw => {
      if (raw) {
        setRecent(JSON.parse(raw));
      }
    });
  }, []);

  const saveRecent = useCallback(
    async (term: string) => {
      const next = [term, ...recent.filter(r => r !== term)].slice(0, 10);
      setRecent(next);
      await AsyncStorage.setItem(RECENT_KEY, JSON.stringify(next));
    },
    [recent],
  );

  const clearRecent = useCallback(async () => {
    setRecent([]);
    await AsyncStorage.removeItem(RECENT_KEY);
  }, []);

  const {data: results, isFetching} = useQuery({
    queryKey: ['search', query, sortBy],
    queryFn: () => productService.getProducts({query, sortBy}),
    enabled: query.length >= 2,
  });

  const onSearch = (term: string) => {
    setQuery(term);
    if (term.length >= 2) {
      saveRecent(term);
    }
  };

  const renderProduct = ({item}: {item: Product}) => (
    <Pressable
      style={[styles.card, {backgroundColor: theme.colors.surface}]}
      onPress={() =>
        navigation.navigate('ProductDetails', {productId: item.id})
      }>
      <Image source={{uri: item.images[0]}} style={styles.cardImage} />
      <View style={styles.cardInfo}>
        <Text
          style={[styles.cardName, {color: theme.colors.text}]}
          numberOfLines={2}>
          {item.name}
        </Text>
        <Text style={[styles.cardPrice, {color: theme.colors.primary}]}>
          ${item.price.toFixed(2)}
        </Text>
        <View style={styles.ratingRow}>
          <Icon name="star" size={11} color={colors.accent[500]} />
          <Text style={[styles.ratingText, {color: theme.colors.textSecondary}]}>
            {item.rating}
          </Text>
        </View>
      </View>
    </Pressable>
  );

  const showResults = query.length >= 2;

  return (
    <View
      style={[
        styles.container,
        {backgroundColor: theme.colors.background, paddingTop: insets.top},
      ]}>
      {/* Search bar */}
      <View style={styles.searchRow}>
        <Pressable onPress={() => navigation.goBack()} hitSlop={8}>
          <Icon name="arrow-left" size={22} color={theme.colors.text} />
        </Pressable>
        <View
          style={[
            styles.inputWrap,
            {
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.border,
            },
          ]}>
          <Icon name="search" size={18} color={theme.colors.textMuted} />
          <TextInput
            style={[styles.input, {color: theme.colors.text}]}
            placeholder="Search products…"
            placeholderTextColor={theme.colors.textMuted}
            value={query}
            onChangeText={setQuery}
            onSubmitEditing={() => onSearch(query)}
            autoFocus
            returnKeyType="search"
          />
          {query.length > 0 && (
            <Pressable onPress={() => setQuery('')} hitSlop={8}>
              <Icon name="x" size={16} color={theme.colors.textMuted} />
            </Pressable>
          )}
        </View>
        {showResults && (
          <Pressable onPress={() => setFilterOpen(true)} hitSlop={8}>
            <Icon name="sliders" size={20} color={theme.colors.text} />
          </Pressable>
        )}
      </View>

      {!showResults ? (
        <View style={styles.preSearch}>
          {/* Recent searches */}
          {recent.length > 0 && (
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Text
                  style={[styles.sectionTitle, {color: theme.colors.text}]}>
                  Recent Searches
                </Text>
                <Pressable onPress={clearRecent}>
                  <Text
                    style={[
                      styles.clearText,
                      {color: theme.colors.textMuted},
                    ]}>
                    Clear
                  </Text>
                </Pressable>
              </View>
              {recent.map((term, i) => (
                <Pressable
                  key={i}
                  style={styles.recentItem}
                  onPress={() => onSearch(term)}>
                  <Icon name="clock" size={16} color={theme.colors.textMuted} />
                  <Text
                    style={[
                      styles.recentText,
                      {color: theme.colors.text},
                    ]}>
                    {term}
                  </Text>
                </Pressable>
              ))}
            </View>
          )}

          {/* Suggestions */}
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
              Popular Searches
            </Text>
            <View style={styles.suggestionsWrap}>
              {searchSuggestions.map((s, i) => (
                <Pressable
                  key={i}
                  style={[
                    styles.suggestChip,
                    {
                      backgroundColor: theme.colors.surface,
                      borderColor: theme.colors.border,
                    },
                  ]}
                  onPress={() => onSearch(s)}>
                  <Text
                    style={[
                      styles.suggestText,
                      {color: theme.colors.text},
                    ]}>
                    {s}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        </View>
      ) : (
        <FlatList
          data={results}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.grid}
          showsVerticalScrollIndicator={false}
          keyExtractor={p => p.id}
          renderItem={renderProduct}
          ListEmptyComponent={
            !isFetching ? (
              <View style={styles.empty}>
                <Icon name="search" size={48} color={theme.colors.textMuted} />
                <Text style={[styles.emptyText, {color: theme.colors.textMuted}]}>
                  No results for "{query}"
                </Text>
              </View>
            ) : null
          }
        />
      )}

      {/* Filter modal */}
      <Modal
        visible={filterOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setFilterOpen(false)}>
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setFilterOpen(false)}
        />
        <View
          style={[
            styles.filterSheet,
            {backgroundColor: theme.colors.surface},
          ]}>
          <View style={styles.filterHandle} />
          <Text style={[styles.filterTitle, {color: theme.colors.text}]}>
            Sort By
          </Text>
          {SORT_OPTIONS.map(opt => (
            <Pressable
              key={opt.value}
              style={[
                styles.filterOption,
                sortBy === opt.value && {
                  backgroundColor: theme.colors.primaryMuted,
                },
              ]}
              onPress={() => {
                setSortBy(opt.value);
                setFilterOpen(false);
              }}>
              <Text
                style={[
                  styles.filterOptionText,
                  {
                    color:
                      sortBy === opt.value
                        ? theme.colors.primary
                        : theme.colors.text,
                    fontWeight:
                      sortBy === opt.value
                        ? typography.weight.semibold
                        : typography.weight.regular,
                  },
                ]}>
                {opt.label}
              </Text>
              {sortBy === opt.value && (
                <Icon name="check" size={18} color={theme.colors.primary} />
              )}
            </Pressable>
          ))}
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1},
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    gap: spacing.md,
  },
  inputWrap: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    height: 44,
    borderRadius: radii.md,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
  },
  input: {flex: 1, fontSize: typography.size.md, height: '100%'},
  preSearch: {paddingHorizontal: spacing.xl},
  section: {marginBottom: spacing.xl},
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.semibold,
  },
  clearText: {fontSize: typography.size.sm},
  recentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
  },
  recentText: {fontSize: typography.size.md},
  suggestionsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  suggestChip: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radii.full,
    borderWidth: 1,
  },
  suggestText: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.medium,
  },
  grid: {paddingHorizontal: spacing.xl, paddingBottom: 100},
  row: {gap: spacing.md, marginBottom: spacing.md},
  card: {
    width: CARD_W,
    borderRadius: radii.lg,
    overflow: 'hidden',
    ...shadows.sm,
  },
  cardImage: {width: '100%', height: CARD_W},
  cardInfo: {padding: spacing.md},
  cardName: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.medium,
    marginBottom: spacing.xs,
  },
  cardPrice: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.bold,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginTop: spacing.xs,
  },
  ratingText: {fontSize: typography.size.xs},
  empty: {
    alignItems: 'center',
    paddingTop: 100,
    gap: spacing.md,
  },
  emptyText: {fontSize: typography.size.md},
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  filterSheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    borderTopLeftRadius: radii['2xl'],
    borderTopRightRadius: radii['2xl'],
    padding: spacing.xl,
    paddingBottom: 40,
    ...shadows.lg,
  },
  filterHandle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#CCC',
    alignSelf: 'center',
    marginBottom: spacing.xl,
  },
  filterTitle: {
    fontSize: typography.size.lg,
    fontWeight: typography.weight.semibold,
    marginBottom: spacing.lg,
  },
  filterOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.md,
    borderRadius: radii.md,
  },
  filterOptionText: {fontSize: typography.size.md},
});
