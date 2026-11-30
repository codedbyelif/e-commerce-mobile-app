import { ReactNode, useEffect, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

interface MarqueeProps {
  children: ReactNode;
  /** Time in ms for one full copy of the content to scroll past. */
  duration: number;
  reverse?: boolean;
}

/** Endless horizontal ticker, the native take on the web's marqueeLeft/Right keyframes. */
export function Marquee({ children, duration, reverse = false }: MarqueeProps) {
  const [contentWidth, setContentWidth] = useState(0);
  const offset = useSharedValue(0);

  useEffect(() => {
    if (!contentWidth) return;
    const from = reverse ? -contentWidth : 0;
    const to = reverse ? 0 : -contentWidth;
    offset.set(from);
    offset.set(withRepeat(withTiming(to, { duration, easing: Easing.linear }), -1, false));
    return () => cancelAnimation(offset);
  }, [contentWidth, duration, reverse, offset]);

  const animatedStyle = useAnimatedStyle(() => ({ transform: [{ translateX: offset.get() }] }));

  return (
    // A non-scrollable ScrollView gives the row unbounded width so nothing wraps.
    <ScrollView horizontal scrollEnabled={false} showsHorizontalScrollIndicator={false}>
      <Animated.View style={[styles.row, animatedStyle]}>
        <View style={styles.row} onLayout={(e) => setContentWidth(e.nativeEvent.layout.width)}>
          {children}
        </View>
        <View style={styles.row}>{children}</View>
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
