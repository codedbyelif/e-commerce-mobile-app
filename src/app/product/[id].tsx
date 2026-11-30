import { Feather, Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { Image } from 'expo-image';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ReviewsSection } from '@/components/reviews-section';
import { SizeGuideModal } from '@/components/size-guide-modal';
import { SkeletonBlock } from '@/components/skeleton';
import { Text } from '@/components/text';
import { Toast } from '@/components/toast';
import { Button, EmptyState } from '@/components/ui';
import { Colors, Fonts, Spacing, tracking } from '@/constants/theme';
import { useCart } from '@/context/cart-context';
import { useFavorites } from '@/context/favorites-context';
import { formatPrice } from '@/lib/format';
import { resolveImageUrl } from '@/lib/images';
import { supabase } from '@/lib/supabase';
import type { Product, SizeStock } from '@/lib/types';

// Fallbacks match the web's ProductDetailView.
const DEFAULT_SIZES = ['S', 'M', 'L', 'XL'];
const DEFAULT_DETAILS = [
  'Sürdürülebilir materyallerle üretilmiştir.',
  'Kuru temizleme önerilir.',
  'Model 178 cm boyundadır ve S beden giymektedir.',
];

export default function ProductScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const { addItem, totalCount } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [sizeStocks, setSizeStocks] = useState<SizeStock[]>([]);
  const [imageIndex, setImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);
  const toastTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      supabase.from('products').select('*').eq('id', id).single(),
      supabase.from('product_size_stock').select('size, stock').eq('product_id', id),
    ]).then(([productRes, stockRes]) => {
      if (cancelled) return;
      setProduct(productRes.error ? null : (productRes.data as Product));
      setSizeStocks((stockRes.data as SizeStock[]) ?? []);
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [id]);

  const cartButton = (
    <Pressable onPress={() => router.navigate('/cart')} hitSlop={10} accessibilityLabel="Sepet">
      <Feather name="shopping-bag" size={20} color={Colors.black} />
      {totalCount > 0 ? (
        <View style={styles.cartBadge}>
          <Text style={styles.cartBadgeText}>{totalCount}</Text>
        </View>
      ) : null}
    </Pressable>
  );

  if (loading) {
    return (
      <ScrollView style={styles.screen} scrollEnabled={false} contentInsetAdjustmentBehavior="automatic">
        <SkeletonBlock height={(width * 4) / 3} />
        <View style={[styles.info, styles.skeletonInfo]}>
          <SkeletonBlock width="30%" height={10} />
          <SkeletonBlock width="80%" height={24} />
          <SkeletonBlock width="25%" height={18} />
        </View>
      </ScrollView>
    );
  }
  if (!product) return <EmptyState icon="alert-circle" title="Ürün bulunamadı." />;

  const images = product.images?.length ? product.images : [product.image_url];
  const sizes = product.sizes ?? DEFAULT_SIZES;
  const details = product.details ?? DEFAULT_DETAILS;
  const isFav = isFavorite(product.id);

  const getSizeStock = (size: string) => sizeStocks.find((s) => s.size === size)?.stock ?? null;
  const isOutOfStock = selectedSize !== null && getSizeStock(selectedSize) === 0;

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    const added = addItem(
      {
        id: product.id,
        name: product.name,
        price: product.price,
        image_url: images[0],
        category: product.category,
        size: selectedSize,
      },
      quantity
    );
    if (added) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setToastVisible(true);
      clearTimeout(toastTimer.current);
      toastTimer.current = setTimeout(() => setToastVisible(false), 2500);
    }
  };

  return (
    <>
      <Stack.Screen options={{ title: product.category, headerRight: () => cartButton }} />
      <View style={styles.screen}>
        <ScrollView contentContainerStyle={styles.content} contentInsetAdjustmentBehavior="automatic">
          {/* Gallery */}
          <View>
            <FlatList
              data={images}
              keyExtractor={(img, i) => `${img}-${i}`}
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
              onMomentumScrollEnd={(e) => setImageIndex(Math.round(e.nativeEvent.contentOffset.x / width))}
              renderItem={({ item }) => (
                <Image
                  source={resolveImageUrl(item)}
                  style={{ width, height: (width * 4) / 3, backgroundColor: Colors.neutral50 }}
                  contentFit="cover"
                  contentPosition="top"
                  transition={300}
                />
              )}
            />
            {images.length > 1 ? (
              <View style={styles.pager}>
                {images.map((_, i) => (
                  <View key={i} style={[styles.pagerDot, i === imageIndex && styles.pagerDotActive]} />
                ))}
              </View>
            ) : null}
          </View>

          {/* Info */}
          <View style={styles.info}>
            <Text style={styles.category}>{product.category}</Text>
            <Text style={styles.name}>{product.name}</Text>
            <Text style={styles.price}>{formatPrice(product.price)}</Text>
            {product.description ? <Text style={styles.description}>{product.description}</Text> : null}

            {sizes.length > 0 ? (
              <View style={styles.block}>
                <View style={styles.blockHeader}>
                  <Text style={styles.blockLabel}>Beden</Text>
                  <Pressable onPress={() => setSizeGuideOpen(true)} hitSlop={8}>
                    <Text style={styles.guideLink}>Beden Rehberi</Text>
                  </Pressable>
                </View>
                <View style={styles.sizes}>
                  {sizes.map((size) => {
                    const outOfStock = getSizeStock(size) === 0;
                    const selected = selectedSize === size;
                    return (
                      <Pressable
                        key={size}
                        disabled={outOfStock}
                        onPress={() => {
                          Haptics.selectionAsync();
                          setSelectedSize(size);
                        }}
                        style={[
                          styles.size,
                          selected && styles.sizeSelected,
                          outOfStock && styles.sizeDisabled,
                        ]}>
                        {outOfStock ? <View style={styles.sizeStrike} /> : null}
                        <Text
                          style={[
                            styles.sizeText,
                            selected && styles.sizeTextSelected,
                            outOfStock && styles.sizeTextDisabled,
                          ]}>
                          {size}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
                {isOutOfStock ? <Text style={styles.stockWarning}>Bu beden şu an stokta yok.</Text> : null}
              </View>
            ) : null}

            <View style={styles.block}>
              <Text style={[styles.blockLabel, styles.blockLabelSpaced]}>Adet</Text>
              <View style={styles.stepper}>
                <Pressable
                  onPress={() => setQuantity((q) => Math.max(1, q - 1))}
                  style={styles.stepperButton}>
                  <Feather name="minus" size={14} color={Colors.ink} />
                </Pressable>
                <Text style={styles.stepperValue}>{quantity}</Text>
                <Pressable onPress={() => setQuantity((q) => q + 1)} style={styles.stepperButton}>
                  <Feather name="plus" size={14} color={Colors.ink} />
                </Pressable>
              </View>
            </View>

            {details.length > 0 ? (
              <View style={styles.accordion}>
                <Pressable onPress={() => setDetailsOpen((o) => !o)} style={styles.accordionHeader}>
                  <Text style={styles.accordionTitle}>Ürün Detayları</Text>
                  <Feather
                    name={detailsOpen ? 'chevron-up' : 'chevron-down'}
                    size={16}
                    color={Colors.neutral400}
                  />
                </Pressable>
                {detailsOpen ? (
                  <View style={styles.accordionBody}>
                    {details.map((detail, i) => (
                      <Text key={i} style={styles.detail}>
                        {detail}
                      </Text>
                    ))}
                  </View>
                ) : null}
              </View>
            ) : null}
          </View>

          <ReviewsSection productId={product.id} />
        </ScrollView>

        {/* Sits just above the purchase bar (bar = 12 + 52 button + 12 + bottom inset). */}
        <View style={[styles.toastSlot, { bottom: insets.bottom + 76 }]} pointerEvents="box-none">
          {toastVisible ? (
            <Toast message="Sepete eklendi" actionLabel="Sepete Git" onAction={() => router.navigate('/cart')} />
          ) : null}
        </View>

        {/* Sticky purchase bar */}
        <View style={[styles.bar, { paddingBottom: insets.bottom + 12 }]}>
          <Button
            label={isOutOfStock ? 'Stokta Yok' : 'Sepete Ekle'}
            onPress={handleAddToCart}
            disabled={isOutOfStock}
            style={styles.barButton}
          />
          <Pressable
            onPress={() => toggleFavorite(product.id)}
            style={styles.favButton}
            accessibilityLabel={isFav ? 'Favorilerden Çıkar' : 'Favorilere Ekle'}>
            <Ionicons
              name={isFav ? 'heart' : 'heart-outline'}
              size={20}
              color={isFav ? Colors.red : Colors.neutral500}
            />
          </Pressable>
        </View>
      </View>

      <SizeGuideModal visible={sizeGuideOpen} onClose={() => setSizeGuideOpen(false)} />
    </>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  content: {
    paddingBottom: Spacing.xxl,
  },
  cartBadge: {
    position: 'absolute',
    top: -6,
    right: -8,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: Colors.black,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  cartBadgeText: {
    fontFamily: Fonts.medium,
    fontSize: 9,
    color: Colors.white,
  },
  pager: {
    position: 'absolute',
    bottom: 16,
    alignSelf: 'center',
    flexDirection: 'row',
    gap: 6,
  },
  pagerDot: {
    width: 14,
    height: 1.5,
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
  pagerDotActive: {
    width: 28,
    backgroundColor: Colors.black,
  },
  info: {
    paddingHorizontal: 20,
    paddingTop: Spacing.lg,
  },
  skeletonInfo: {
    gap: 12,
  },
  category: {
    fontFamily: Fonts.regular,
    fontSize: 10,
    letterSpacing: tracking(10, 0.3),
    color: Colors.neutral400,
    textTransform: 'uppercase',
    marginBottom: 10,
  },
  name: {
    fontFamily: Fonts.serif,
    fontSize: 26,
    lineHeight: 34,
    letterSpacing: tracking(26, 0.03),
    color: Colors.ink,
    marginBottom: 12,
  },
  price: {
    fontFamily: Fonts.medium,
    fontSize: 18,
    color: Colors.ink,
    marginBottom: Spacing.lg,
  },
  description: {
    fontFamily: Fonts.light,
    fontSize: 13,
    lineHeight: 21,
    color: Colors.neutral500,
    marginBottom: Spacing.lg,
  },
  block: {
    marginBottom: Spacing.lg,
  },
  blockHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  blockLabel: {
    fontFamily: Fonts.regular,
    fontSize: 10,
    letterSpacing: tracking(10, 0.25),
    color: Colors.neutral500,
    textTransform: 'uppercase',
  },
  blockLabelSpaced: {
    marginBottom: 12,
  },
  guideLink: {
    fontFamily: Fonts.regular,
    fontSize: 10,
    letterSpacing: tracking(10, 0.15),
    color: Colors.neutral400,
    textDecorationLine: 'underline',
  },
  sizes: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  size: {
    width: 48,
    height: 48,
    borderWidth: 1,
    borderColor: Colors.neutral200,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  sizeSelected: {
    backgroundColor: Colors.black,
    borderColor: Colors.black,
  },
  sizeDisabled: {
    borderColor: Colors.neutral100,
  },
  sizeStrike: {
    position: 'absolute',
    width: 64,
    height: 1,
    backgroundColor: Colors.neutral200,
    transform: [{ rotate: '45deg' }],
  },
  sizeText: {
    fontFamily: Fonts.medium,
    fontSize: 12,
    color: Colors.neutral700,
  },
  sizeTextSelected: {
    color: Colors.white,
  },
  sizeTextDisabled: {
    color: Colors.neutral300,
  },
  stockWarning: {
    fontFamily: Fonts.regular,
    fontSize: 11,
    color: Colors.red,
    marginTop: 12,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: Colors.neutral200,
  },
  stepperButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepperValue: {
    width: 44,
    textAlign: 'center',
    fontFamily: Fonts.medium,
    fontSize: 13,
    color: Colors.ink,
  },
  accordion: {
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: Colors.neutral100,
  },
  accordionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 20,
  },
  accordionTitle: {
    fontFamily: Fonts.medium,
    fontSize: 11,
    letterSpacing: tracking(11, 0.2),
    color: Colors.neutral700,
    textTransform: 'uppercase',
  },
  accordionBody: {
    paddingBottom: 20,
    gap: 8,
  },
  detail: {
    fontFamily: Fonts.light,
    fontSize: 12,
    color: Colors.neutral500,
  },
  bar: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 20,
    paddingTop: 12,
    backgroundColor: Colors.white,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: Colors.neutral200,
  },
  toastSlot: {
    position: 'absolute',
    left: 0,
    right: 0,
    zIndex: 1,
  },
  barButton: {
    flex: 1,
  },
  favButton: {
    width: 52,
    height: 52,
    borderWidth: 1,
    borderColor: Colors.neutral200,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
