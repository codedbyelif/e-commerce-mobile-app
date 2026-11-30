import { useEffect, useState } from 'react';
import { StyleSheet } from 'react-native';
import Animated, { FadeOut } from 'react-native-reanimated';

import { Text } from '@/components/text';
import { Colors, Fonts } from '@/constants/theme';

/**
 * Continues the native splash (black, Inter Bold "EL'S") in JS, then fades into the app.
 * Also shows in Expo Go, whose own loading screen can't be customized.
 */
export function SplashOverlay() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setVisible(false), 1100);
    return () => clearTimeout(t);
  }, []);

  if (!visible) return null;

  return (
    <Animated.View exiting={FadeOut.duration(500)} style={styles.overlay} pointerEvents="none">
      <Text style={styles.logo}>EL&apos;S</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: Colors.black,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    fontFamily: Fonts.logo,
    fontSize: 72,
    color: Colors.white,
  },
});
