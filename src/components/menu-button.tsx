import { Feather } from '@expo/vector-icons';
import { Pressable, StyleProp, ViewStyle } from 'react-native';

import { Colors } from '@/constants/theme';
import { useMenu } from '@/context/menu-context';

/** Hamburger icon that opens the side menu. */
export function MenuButton({
  color = Colors.black,
  style,
}: {
  color?: string;
  style?: StyleProp<ViewStyle>;
}) {
  const { openMenu } = useMenu();
  return (
    <Pressable onPress={openMenu} hitSlop={12} style={style} accessibilityLabel="Menü">
      <Feather name="menu" size={22} color={color} />
    </Pressable>
  );
}
