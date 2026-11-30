import { ReactElement } from 'react';
import { FlatList, RefreshControl, StyleSheet, useWindowDimensions, View } from 'react-native';

import { ProductCard } from '@/components/product-card';
import { ProductCardSkeleton } from '@/components/skeleton';
import { EmptyState } from '@/components/ui';
import { Colors, Spacing } from '@/constants/theme';
import type { Product } from '@/lib/types';

const H_PADDING = 20;
const COLUMN_GAP = 14;

interface ProductGridProps {
  products: Product[];
  loading: boolean;
  header?: ReactElement;
  emptyTitle: string;
  emptyMessage?: string;
  refreshing?: boolean;
  onRefresh?: () => void;
}

export function ProductGrid({
  products,
  loading,
  header,
  emptyTitle,
  emptyMessage,
  refreshing = false,
  onRefresh,
}: ProductGridProps) {
  const { width } = useWindowDimensions();
  // Fixed width keeps a lone last item from stretching across both columns.
  const itemWidth = (width - H_PADDING * 2 - COLUMN_GAP) / 2;

  return (
    <FlatList
      data={loading ? [] : products}
      keyExtractor={(item) => item.id}
      numColumns={2}
      renderItem={({ item }) => (
        <View style={{ width: itemWidth }}>
          <ProductCard product={item} />
        </View>
      )}
      ListHeaderComponent={header}
      ListEmptyComponent={
        loading ? (
          <View style={styles.skeletons}>
            {[0, 1, 2, 3].map((i) => (
              <ProductCardSkeleton key={i} width={itemWidth} />
            ))}
          </View>
        ) : (
          <EmptyState icon="shopping-bag" title={emptyTitle} message={emptyMessage} />
        )
      }
      columnWrapperStyle={styles.row}
      contentContainerStyle={styles.content}
      contentInsetAdjustmentBehavior="automatic"
      keyboardDismissMode="on-drag"
      refreshControl={
        onRefresh ? (
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={Colors.neutral400} />
        ) : undefined
      }
      style={styles.list}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  content: {
    paddingBottom: Spacing.xxl,
  },
  row: {
    paddingHorizontal: H_PADDING,
    gap: COLUMN_GAP,
    marginBottom: Spacing.xl,
  },
  skeletons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: H_PADDING,
    columnGap: COLUMN_GAP,
    rowGap: Spacing.xl,
  },
});
