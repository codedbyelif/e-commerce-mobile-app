import { useEffect } from 'react';
import { DimensionValue, StyleSheet, View } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { Colors, Spacing } from '@/constants/theme';

/** Grey placeholder block that gently pulses while content loads. */
export function SkeletonBlock({
  width = '100%',
  height,
}: {
  width?: DimensionValue;
  height: DimensionValue;
}) {
  const opacity = useSharedValue(1);

  useEffect(() => {
    opacity.set(withRepeat(withTiming(0.45, { duration: 800, easing: Easing.inOut(Easing.ease) }), -1, true));
    return () => cancelAnimation(opacity);
  }, [opacity]);

  const animatedStyle = useAnimatedStyle(() => ({ opacity: opacity.get() }));

  return <Animated.View style={[styles.block, { width, height }, animatedStyle]} />;
}

/** Placeholder shaped like ProductCard, used in place of a spinner. */
export function ProductCardSkeleton({ width }: { width: number }) {
  return (
    <View style={{ width }}>
      <SkeletonBlock height={(width * 4) / 3} />
      <View style={styles.lines}>
        <SkeletonBlock width="45%" height={8} />
        <SkeletonBlock width="85%" height={12} />
        <SkeletonBlock width="35%" height={12} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  block: {
    backgroundColor: Colors.neutral100,
  },
  lines: {
    paddingTop: Spacing.sm + 4,
    gap: 7,
  },
});
