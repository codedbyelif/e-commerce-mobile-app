import { NativeTabs } from 'expo-router/native-tabs';

import { Colors, Fonts } from '@/constants/theme';
import { useCart } from '@/context/cart-context';
import { useFavorites } from '@/context/favorites-context';

// NativeTabs ignores `hidden` whenever the badge has text, so a zero count must send none.
const badgeText = (count: number) => (count > 0 ? String(count) : undefined);

export default function TabLayout() {
  const { totalCount } = useCart();
  const { favorites } = useFavorites();

  return (
    <NativeTabs
      tintColor={Colors.black}
      iconColor={{ default: Colors.neutral400, selected: Colors.black }}
      labelStyle={{
        default: { color: Colors.neutral400, fontFamily: Fonts.regular, fontSize: 10 },
        selected: { color: Colors.black, fontFamily: Fonts.medium, fontSize: 10 },
      }}
      backgroundColor={Colors.white}
      badgeBackgroundColor={Colors.black}>
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Ana Sayfa</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf={{ default: 'house', selected: 'house.fill' }} md="home" />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="shop">
        <NativeTabs.Trigger.Label>Keşfet</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="magnifyingglass" md="search" />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="favorites">
        <NativeTabs.Trigger.Label>Favoriler</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf={{ default: 'heart', selected: 'heart.fill' }} md="favorite" />
        <NativeTabs.Trigger.Badge hidden={favorites.length === 0}>
          {badgeText(favorites.length)}
        </NativeTabs.Trigger.Badge>
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="cart">
        <NativeTabs.Trigger.Label>Sepet</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf={{ default: 'bag', selected: 'bag.fill' }} md="shopping_bag" />
        <NativeTabs.Trigger.Badge hidden={totalCount === 0}>{badgeText(totalCount)}</NativeTabs.Trigger.Badge>
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="account">
        <NativeTabs.Trigger.Label>Hesabım</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf={{ default: 'person', selected: 'person.fill' }} md="person" />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
