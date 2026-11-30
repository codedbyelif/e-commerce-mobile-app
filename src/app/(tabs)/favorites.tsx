import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ProductGrid } from '@/components/product-grid';
import { Text } from '@/components/text';
import { EmptyState, TabTitle } from '@/components/ui';
import { Colors, Fonts, Spacing, tracking } from '@/constants/theme';
import { useAuth } from '@/context/auth-context';
import { useFavorites } from '@/context/favorites-context';
import { supabase } from '@/lib/supabase';
import type { Product } from '@/lib/types';

export default function FavoritesScreen() {
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const { favorites, loading: favoritesLoading } = useFavorites();
  const [fetched, setFetched] = useState<Product[] | null>(null);

  useEffect(() => {
    if (favoritesLoading || favorites.length === 0) return;
    let cancelled = false;
    supabase
      .from('products')
      .select('*')
      .in('id', favorites)
      .then(({ data, error }) => {
        if (!cancelled) setFetched(!error && data ? (data as Product[]) : []);
      });
    return () => {
      cancelled = true;
    };
  }, [favorites, favoritesLoading]);

  // Filtering lets an un-favorited item disappear immediately, without a refetch.
  const products = (fetched ?? []).filter((p) => favorites.includes(p.id));
  const loading = favoritesLoading || (favorites.length > 0 && fetched === null);

  return (
    <View style={[styles.screen, { paddingTop: insets.top + Spacing.md }]}>
      <View style={styles.top}>
        <TabTitle>Favorilerim</TabTitle>
        {user ? (
          <Text style={styles.count}>{loading ? 'Yükleniyor...' : `${products.length} Ürün Arzulandı`}</Text>
        ) : null}
      </View>

      {user ? (
        <ProductGrid
          products={products}
          loading={loading}
          emptyTitle="Favori listeniz boş"
          emptyMessage="Beğendiğiniz ürünleri kalp ikonuna dokunarak kaydedin."
        />
      ) : (
        <EmptyState
          icon="heart"
          title="Favorilerinizi görmek için giriş yapın"
          message="Beğendiğiniz ürünleri kaydedin, tüm cihazlarınızda görün."
          actionLabel="Giriş Yap"
          onAction={() => router.push('/auth')}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  top: {
    paddingHorizontal: 20,
    paddingBottom: Spacing.lg,
  },
  count: {
    fontFamily: Fonts.regular,
    fontSize: 11,
    letterSpacing: tracking(11, 0.1),
    color: Colors.neutral400,
    textTransform: 'uppercase',
    marginTop: 4,
  },
});
