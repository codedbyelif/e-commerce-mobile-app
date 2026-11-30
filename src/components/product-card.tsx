import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { Text } from '@/components/text';
import { Colors, Fonts, Spacing, tracking } from '@/constants/theme';
import { useFavorites } from '@/context/favorites-context';
import { formatPrice } from '@/lib/format';
import { resolveImageUrl } from '@/lib/images';
import type { Product } from '@/lib/types';

export function ProductCard({ product }: { product: Product }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const isFav = isFavorite(product.id);

  return (
    <Pressable
      onPress={() => router.push({ pathname: '/product/[id]', params: { id: product.id } })}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <View style={styles.imageWrap}>
        <Image
          source={resolveImageUrl(product.image_url)}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
          contentPosition="top"
          transition={300}
        />
        {product.tag ? (
          <View style={styles.tag}>
            <Text style={styles.tagText}>{product.tag}</Text>
          </View>
        ) : null}
        <Pressable
          onPress={() => toggleFavorite(product.id)}
          hitSlop={8}
          style={styles.favButton}
          accessibilityLabel={isFav ? 'Favorilerden Çıkar' : 'Favorilere Ekle'}>
          <Ionicons
            name={isFav ? 'heart' : 'heart-outline'}
            size={17}
            color={isFav ? Colors.red : Colors.neutral500}
          />
        </Pressable>
      </View>

      <View style={styles.info}>
        {product.brand ? <Text style={styles.meta}>{product.brand}</Text> : null}
        <Text style={styles.meta} numberOfLines={1}>
          {product.category}
        </Text>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>
        <Text style={styles.price}>{formatPrice(product.price)}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
  },
  pressed: {
    opacity: 0.85,
  },
  imageWrap: {
    aspectRatio: 3 / 4,
    backgroundColor: Colors.neutral50,
    overflow: 'hidden',
  },
  tag: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: Colors.black,
    paddingHorizontal: 7,
    paddingVertical: 3,
  },
  tagText: {
    fontFamily: Fonts.regular,
    fontSize: 9,
    letterSpacing: tracking(9, 0.15),
    color: Colors.white,
    textTransform: 'uppercase',
  },
  favButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.85)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: {
    paddingTop: Spacing.sm + 4,
    gap: 2,
  },
  meta: {
    fontFamily: Fonts.regular,
    fontSize: 10,
    letterSpacing: tracking(10, 0.12),
    color: Colors.neutral400,
    textTransform: 'uppercase',
  },
  name: {
    fontFamily: Fonts.serif,
    fontSize: 14,
    color: Colors.ink,
    marginTop: 2,
    lineHeight: 19,
  },
  price: {
    fontFamily: Fonts.medium,
    fontSize: 13,
    color: Colors.ink,
    marginTop: 4,
  },
});
