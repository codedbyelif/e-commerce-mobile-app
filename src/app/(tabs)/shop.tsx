import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ProductGrid } from '@/components/product-grid';
import { Text } from '@/components/text';
import { Eyebrow, TabTitle } from '@/components/ui';
import { Colors, Fonts, Spacing, tracking } from '@/constants/theme';
import { MAIN_CATEGORIES, searchProducts } from '@/lib/categories';
import type { Product } from '@/lib/types';

export default function ShopScreen() {
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');
  const [debounced, setDebounced] = useState('');
  const [result, setResult] = useState<{ query: string; products: Product[] } | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setDebounced(query.trim()), 350);
    return () => clearTimeout(t);
  }, [query]);

  useEffect(() => {
    if (!debounced) return;
    let cancelled = false;
    searchProducts(debounced)
      .catch(() => [])
      .then((products) => !cancelled && setResult({ query: debounced, products }));
    return () => {
      cancelled = true;
    };
  }, [debounced]);

  const loading = !!debounced && result?.query !== debounced;
  const results = !loading && result ? result.products : [];

  return (
    <View style={[styles.screen, { paddingTop: insets.top + Spacing.md }]}>
      <View style={styles.top}>
        <TabTitle>Keşfet</TabTitle>
        <View style={styles.searchBox}>
          <Feather name="search" size={17} color={Colors.neutral500} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Ürün veya kategori ara..."
            placeholderTextColor={Colors.neutral400}
            style={styles.searchInput}
            returnKeyType="search"
            autoCorrect={false}
          />
          {query ? (
            <Pressable onPress={() => setQuery('')} hitSlop={10} accessibilityLabel="Temizle">
              <Feather name="x-circle" size={17} color={Colors.neutral400} />
            </Pressable>
          ) : null}
        </View>
      </View>

      {debounced ? (
        <ProductGrid
          products={results}
          loading={loading}
          emptyTitle="Sonuç bulunamadı."
          emptyMessage="Farklı bir arama terimi deneyin."
          header={
            <Text style={styles.resultCount}>
              &ldquo;{debounced}&rdquo; için {loading ? 'aranıyor...' : `${results.length} sonuç bulundu`}
            </Text>
          }
        />
      ) : (
        <ScrollView contentContainerStyle={styles.content} keyboardDismissMode="on-drag">
          <Eyebrow style={styles.sectionLabel}>Kategoriler</Eyebrow>
          <View style={styles.tiles}>
            {MAIN_CATEGORIES.map((category) => (
              <Pressable
                key={category.key}
                onPress={() => router.push({ pathname: '/category/[key]', params: { key: category.key } })}
                style={({ pressed }) => [styles.tile, pressed && styles.pressed]}>
                <View style={styles.tileText}>
                  <Text style={styles.tileName}>{category.name}</Text>
                  {category.subcategories.length > 0 ? (
                    <Text style={styles.tileMeta}>{category.subcategories.length} alt kategori</Text>
                  ) : null}
                  <View style={styles.tileLink}>
                    <Text style={styles.tileLinkText}>Keşfet</Text>
                    <Feather name="arrow-right" size={12} color={Colors.black} />
                  </View>
                </View>
                {/* Every photo sits in the same frame: product shots whole, model shots from the top. */}
                <View
                  style={[styles.tilePhoto, { backgroundColor: category.imageBackground ?? Colors.white }]}>
                  <Image
                    source={category.image}
                    style={category.imageFit === 'contain' ? styles.photoContain : StyleSheet.absoluteFill}
                    contentFit={category.imageFit}
                    contentPosition={category.imageFit === 'cover' ? 'top' : 'center'}
                  />
                </View>
              </Pressable>
            ))}
          </View>
        </ScrollView>
      )}
    </View>
  );
}

const TILE_HEIGHT = 150;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  top: {
    paddingHorizontal: 20,
    paddingBottom: Spacing.md,
    gap: Spacing.md,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Colors.neutral100,
    paddingHorizontal: 14,
    height: 46,
  },
  searchInput: {
    flex: 1,
    fontFamily: Fonts.regular,
    fontSize: 15,
    color: Colors.ink,
    padding: 0,
  },
  resultCount: {
    fontFamily: Fonts.light,
    fontSize: 13,
    color: Colors.neutral500,
    paddingHorizontal: 20,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.lg,
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: Spacing.xxl,
  },
  sectionLabel: {
    marginTop: Spacing.sm,
    marginBottom: 12,
  },
  pressed: {
    opacity: 0.6,
  },
  tiles: {
    gap: 12,
  },
  tile: {
    flexDirection: 'row',
    height: TILE_HEIGHT,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.neutral100,
    overflow: 'hidden',
  },
  tileText: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'flex-start',
    paddingHorizontal: Spacing.lg,
  },
  tileName: {
    fontFamily: Fonts.serif,
    fontSize: 26,
    letterSpacing: tracking(26, 0.04),
    color: Colors.ink,
  },
  tileMeta: {
    fontFamily: Fonts.light,
    fontSize: 12,
    color: Colors.neutral500,
    marginTop: 2,
  },
  tileLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 14,
    borderBottomWidth: 1,
    borderBottomColor: Colors.black,
    paddingBottom: 2,
  },
  tileLinkText: {
    fontFamily: Fonts.medium,
    fontSize: 10,
    letterSpacing: tracking(10, 0.3),
    color: Colors.black,
    textTransform: 'uppercase',
  },
  tilePhoto: {
    width: '46%',
    backgroundColor: Colors.white,
  },
  photoContain: {
    ...StyleSheet.absoluteFill,
    margin: 12,
  },
});
