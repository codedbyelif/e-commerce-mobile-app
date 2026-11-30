import { Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Alert, FlatList, Pressable, StyleSheet, View } from 'react-native';
import ReanimatedSwipeable from 'react-native-gesture-handler/ReanimatedSwipeable';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Text } from '@/components/text';
import { Button, EmptyState, TabTitle } from '@/components/ui';
import { Colors, Fonts, Spacing, tracking } from '@/constants/theme';
import { CartItem, useCart } from '@/context/cart-context';
import { formatPrice } from '@/lib/format';
import { resolveImageUrl } from '@/lib/images';

export default function CartScreen() {
  const insets = useSafeAreaInsets();
  const { items, totalPrice, totalCount, removeItem, updateQuantity } = useCart();

  const remove = (item: CartItem) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    removeItem(item.id, item.size);
  };

  const renderItem = ({ item }: { item: CartItem }) => (
    <ReanimatedSwipeable
      friction={2}
      rightThreshold={40}
      overshootRight={false}
      renderRightActions={() => (
        <Pressable onPress={() => remove(item)} style={styles.deleteAction} accessibilityLabel="Sil">
          <Feather name="trash-2" size={18} color={Colors.white} />
          <Text style={styles.deleteText}>Sil</Text>
        </Pressable>
      )}>
      <View style={styles.item}>
        <Pressable onPress={() => router.push({ pathname: '/product/[id]', params: { id: item.id } })}>
          <Image
            source={resolveImageUrl(item.image_url)}
            style={styles.image}
            contentFit="cover"
            contentPosition="top"
          />
        </Pressable>
        <View style={styles.itemInfo}>
          <View style={styles.itemTop}>
            <View style={styles.itemText}>
              <Text style={styles.itemCategory}>{item.category}</Text>
              <Text style={styles.itemName} numberOfLines={2}>
                {item.name}
              </Text>
              {item.size ? <Text style={styles.itemSize}>Beden: {item.size}</Text> : null}
            </View>
            <Pressable onPress={() => remove(item)} hitSlop={10} accessibilityLabel="Kaldır">
              <Feather name="x" size={16} color={Colors.neutral400} />
            </Pressable>
          </View>
          <View style={styles.itemBottom}>
            <View style={styles.stepper}>
              <Pressable
                onPress={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                style={styles.stepperButton}>
                <Feather name="minus" size={14} color={Colors.ink} />
              </Pressable>
              <Text style={styles.stepperValue}>{item.quantity}</Text>
              <Pressable
                onPress={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                style={styles.stepperButton}>
                <Feather name="plus" size={14} color={Colors.ink} />
              </Pressable>
            </View>
            <Text style={styles.itemPrice}>{formatPrice(item.price * item.quantity)}</Text>
          </View>
        </View>
      </View>
    </ReanimatedSwipeable>
  );

  return (
    <View style={[styles.screen, { paddingTop: insets.top + Spacing.md }]}>
      <View style={styles.top}>
        <TabTitle>Sepetim</TabTitle>
        {totalCount > 0 ? (
          <Text style={styles.count}>{totalCount} ürün · Silmek için sola kaydırın</Text>
        ) : null}
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => `${item.id}-${item.size ?? 'none'}`}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={
          <EmptyState
            icon="shopping-bag"
            title="Sepetiniz boş"
            actionLabel="Alışverişe Başla"
            onAction={() => router.navigate('/shop')}
          />
        }
      />

      {items.length > 0 ? (
        <View style={styles.footer}>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Toplam</Text>
            <Text style={styles.totalValue}>{formatPrice(totalPrice)}</Text>
          </View>
          <Button
            label="Ödemeye Geç"
            onPress={() =>
              Alert.alert('Ödeme', 'Online ödeme yakında aktif olacak. İlginiz için teşekkür ederiz.')
            }
          />
        </View>
      ) : null}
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
    paddingBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral100,
  },
  count: {
    fontFamily: Fonts.regular,
    fontSize: 12,
    color: Colors.neutral500,
    marginTop: 4,
  },
  list: {
    flexGrow: 1,
  },
  separator: {
    height: 1,
    backgroundColor: Colors.neutral100,
    marginHorizontal: 20,
  },
  // Full-width white row so the swipe action stays hidden until dragged.
  item: {
    flexDirection: 'row',
    gap: Spacing.md,
    paddingHorizontal: 20,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.white,
  },
  deleteAction: {
    width: 88,
    backgroundColor: Colors.red,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  deleteText: {
    fontFamily: Fonts.medium,
    fontSize: 12,
    color: Colors.white,
  },
  image: {
    width: 84,
    height: 112,
    backgroundColor: Colors.neutral50,
  },
  itemInfo: {
    flex: 1,
    justifyContent: 'space-between',
  },
  itemTop: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  itemText: {
    flex: 1,
    gap: 3,
  },
  itemCategory: {
    fontFamily: Fonts.regular,
    fontSize: 10,
    letterSpacing: tracking(10, 0.15),
    color: Colors.neutral400,
    textTransform: 'uppercase',
  },
  itemName: {
    fontFamily: Fonts.serif,
    fontSize: 14,
    lineHeight: 19,
    color: Colors.ink,
  },
  itemSize: {
    fontFamily: Fonts.light,
    fontSize: 11,
    color: Colors.neutral500,
  },
  itemBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.neutral200,
  },
  stepperButton: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepperValue: {
    width: 32,
    textAlign: 'center',
    fontFamily: Fonts.medium,
    fontSize: 12,
    color: Colors.ink,
  },
  itemPrice: {
    fontFamily: Fonts.medium,
    fontSize: 13,
    color: Colors.ink,
  },
  footer: {
    paddingHorizontal: 20,
    paddingVertical: Spacing.lg,
    borderTopWidth: 1,
    borderTopColor: Colors.neutral100,
    gap: Spacing.md,
  },
  totalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  totalLabel: {
    fontFamily: Fonts.regular,
    fontSize: 11,
    letterSpacing: tracking(11, 0.15),
    color: Colors.neutral500,
    textTransform: 'uppercase',
  },
  totalValue: {
    fontFamily: Fonts.medium,
    fontSize: 16,
    color: Colors.ink,
  },
});
