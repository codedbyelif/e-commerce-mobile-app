import { Stack, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { ProductGrid } from '@/components/product-grid';
import { SortButton } from '@/components/sort-sheet';
import { Text } from '@/components/text';
import { EmptyState } from '@/components/ui';
import { Colors, Fonts, Spacing, tracking } from '@/constants/theme';
import { fetchCategoryProducts, getMainCategory, SortKey, sortProducts } from '@/lib/categories';
import type { Product } from '@/lib/types';

export default function CategoryScreen() {
  const { key, sub } = useLocalSearchParams<{ key: string; sub?: string }>();
  const main = getMainCategory(key);
  const [activeSub, setActiveSub] = useState<string | undefined>(sub);
  // Results are tagged with the filter they belong to, so switching chips shows the loader.
  const filterKey = `${key}/${activeSub ?? ''}`;
  const [result, setResult] = useState<{ filterKey: string; products: Product[] } | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [sortBy, setSortBy] = useState<SortKey>('recommended');

  useEffect(() => {
    if (!main) return;
    let cancelled = false;
    fetchCategoryProducts(main, activeSub)
      .catch(() => [])
      .then((products) => !cancelled && setResult({ filterKey, products }));
    return () => {
      cancelled = true;
    };
  }, [main, activeSub, filterKey]);

  const loading = result?.filterKey !== filterKey;
  const products = !loading && result ? result.products : [];

  if (!main) {
    return <EmptyState icon="alert-circle" title="Kategori bulunamadı." />;
  }

  const activeSubDef = main.subcategories.find((s) => s.slug === activeSub);
  const title = activeSubDef?.name ?? main.name;
  const sorted = sortProducts(products, sortBy);

  const header = (
    <View style={styles.header}>
      {main.subcategories.length > 0 ? (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
          {[{ slug: undefined, name: `Tüm ${main.name}` }, ...main.subcategories].map((s) => {
            const selected = s.slug === activeSub;
            return (
              <Pressable
                key={s.slug ?? 'all'}
                onPress={() => setActiveSub(s.slug)}
                style={[styles.chip, selected && styles.chipSelected]}>
                <Text style={[styles.chipText, selected && styles.chipTextSelected]}>{s.name}</Text>
              </Pressable>
            );
          })}
        </ScrollView>
      ) : null}

      <View style={styles.toolbar}>
        <Text style={styles.count}>{loading ? 'Yükleniyor...' : `${sorted.length} ürün`}</Text>
        <SortButton value={sortBy} onChange={setSortBy} />
      </View>
    </View>
  );

  return (
    <>
      <Stack.Screen options={{ title }} />
      <ProductGrid
        products={sorted}
        loading={loading}
        header={header}
        emptyTitle="Bu kategoride henüz ürün bulunmuyor."
        refreshing={refreshing}
        onRefresh={async () => {
          setRefreshing(true);
          try {
            setResult({ filterKey, products: await fetchCategoryProducts(main, activeSub) });
          } catch {
            // Keep the current list if the refresh fails.
          } finally {
            setRefreshing(false);
          }
        }}
      />
    </>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingBottom: Spacing.lg,
  },
  chips: {
    paddingHorizontal: 20,
    gap: 8,
    paddingVertical: Spacing.sm,
  },
  chip: {
    borderWidth: 1,
    borderColor: Colors.neutral200,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  chipSelected: {
    backgroundColor: Colors.black,
    borderColor: Colors.black,
  },
  chipText: {
    fontFamily: Fonts.regular,
    fontSize: 10,
    letterSpacing: tracking(10, 0.15),
    color: Colors.neutral600,
    textTransform: 'uppercase',
  },
  chipTextSelected: {
    color: Colors.white,
  },
  toolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 20,
    marginTop: Spacing.sm,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral100,
  },
  count: {
    fontFamily: Fonts.light,
    fontSize: 12,
    color: Colors.neutral400,
  },
});
