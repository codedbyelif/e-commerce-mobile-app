import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useIsFocused } from 'expo-router';
import { useVideoPlayer, VideoSource, VideoView } from 'expo-video';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { Text } from '@/components/text';
import { Colors, Fonts, tracking } from '@/constants/theme';

export interface HeroSlide {
  video: VideoSource;
  label: string;
  sub: string;
  cta: string;
  onPress: () => void;
}

function HeroVideo({ source, active, playing }: { source: VideoSource; active: boolean; playing: boolean }) {
  const player = useVideoPlayer(source, (p) => {
    p.loop = true;
    p.muted = true;
  });
  const opacity = useSharedValue(active ? 1 : 0);

  useEffect(() => {
    opacity.set(withTiming(active ? 1 : 0, { duration: 1000 }));
  }, [active, opacity]);

  useEffect(() => {
    if (playing) player.play();
    else player.pause();
  }, [playing, player]);

  const animatedStyle = useAnimatedStyle(() => ({ opacity: opacity.get() }));

  return (
    <Animated.View style={[StyleSheet.absoluteFill, animatedStyle]} pointerEvents="none">
      <VideoView
        player={player}
        nativeControls={false}
        contentFit="cover"
        // Two overlapping "cover" videos can be misplaced on Android's default surface.
        surfaceType="textureView"
        style={StyleSheet.absoluteFill}
      />
    </Animated.View>
  );
}

export function HeroSlider({ slides, height }: { slides: HeroSlide[]; height: number }) {
  const [index, setIndex] = useState(0);
  const isFocused = useIsFocused();
  const current = slides[index];

  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % slides.length), 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <View style={[styles.hero, { height }]}>
      {slides.map((slide, i) => (
        <HeroVideo key={i} source={slide.video} active={i === index} playing={isFocused} />
      ))}
      <LinearGradient
        colors={['rgba(0,0,0,0.25)', 'transparent', 'rgba(0,0,0,0.6)']}
        locations={[0, 0.4, 1]}
        style={StyleSheet.absoluteFill}
        pointerEvents="none"
      />

      <View style={styles.content}>
        <Text style={styles.sub}>{current.sub}</Text>
        <Text style={styles.label}>{current.label}</Text>
        <Pressable
          onPress={current.onPress}
          style={({ pressed }) => [styles.cta, pressed && styles.ctaPressed]}>
          <Text style={styles.ctaText}>{current.cta}</Text>
          <Feather name="arrow-right" size={14} color={Colors.white} />
        </Pressable>
      </View>

      <View style={styles.dots}>
        {slides.map((_, i) => (
          <Pressable key={i} onPress={() => setIndex(i)} hitSlop={10}>
            <View style={[styles.dot, i === index && styles.dotActive]} />
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: Colors.black,
    overflow: 'hidden',
  },
  content: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 72,
    paddingHorizontal: 24,
  },
  sub: {
    fontFamily: Fonts.regular,
    fontSize: 10,
    letterSpacing: tracking(10, 0.45),
    color: 'rgba(255,255,255,0.65)',
    textTransform: 'uppercase',
    marginBottom: 12,
  },
  label: {
    fontFamily: Fonts.serif,
    fontSize: 38,
    letterSpacing: tracking(38, 0.04),
    color: Colors.white,
    textAlign: 'center',
    marginBottom: 28,
  },
  cta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.6)',
    paddingHorizontal: 28,
    paddingVertical: 14,
  },
  ctaPressed: {
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  ctaText: {
    fontFamily: Fonts.regular,
    fontSize: 10,
    letterSpacing: tracking(10, 0.3),
    color: Colors.white,
    textTransform: 'uppercase',
  },
  dots: {
    position: 'absolute',
    bottom: 32,
    alignSelf: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  dot: {
    width: 16,
    height: 1.5,
    backgroundColor: 'rgba(255,255,255,0.4)',
  },
  dotActive: {
    width: 32,
    backgroundColor: Colors.white,
  },
});
