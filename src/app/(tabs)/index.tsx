import { Feather } from '@expo/vector-icons';
import { Image, ImageSource } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useIsFocused } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import {
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { HeroSlide, HeroSlider } from '@/components/hero-slider';
import { Marquee } from '@/components/marquee';
import { MenuButton } from '@/components/menu-button';
import { Text } from '@/components/text';
import { Typewriter } from '@/components/typewriter';
import { Eyebrow } from '@/components/ui';
import { Colors, Fonts, Spacing, tracking } from '@/constants/theme';
import { MAIN_CATEGORIES } from '@/lib/categories';

function openCategory(key: string, sub?: string) {
  router.push({ pathname: '/category/[key]', params: sub ? { key, sub } : { key } });
}

const HERO_SLIDES: HeroSlide[] = [
  {
    video: require('@/assets/video/rose.mp4'),
    label: 'Kadın Koleksiyonu',
    sub: 'İlkbahar / Yaz 2026',
    cta: 'Koleksiyonu Keşfet',
    onPress: () => openCategory('kadin'),
  },
  {
    video: require('@/assets/video/jungkook.mp4'),
    label: 'Erkek Koleksiyonu',
    sub: 'İlkbahar / Yaz 2026',
    cta: 'Koleksiyonu Keşfet',
    onPress: () => openCategory('erkek'),
  },
];

const SPLIT_BANNER: { image: ImageSource; label: string; key: string }[] = [
  { image: require('@/assets/images/home/kadin-product-1.jpg'), label: 'KADIN', key: 'kadin' },
  { image: require('@/assets/images/home/erkek-takim-1-b.jpg'), label: 'ERKEK', key: 'erkek' },
];

interface FeaturedItem {
  image: ImageSource;
  /** Product shots are shown whole; model shots are cropped from the top. */
  fit: 'cover' | 'contain';
  /** Photo backdrop colour, so "contain" shots blend into the card. */
  background?: string;
  title: string;
  category: string;
  key: string;
  sub?: string;
}

const FEATURED: FeaturedItem[] = [
  {
    image: require('@/assets/images/home/canta-5.jpg'),
    fit: 'contain',
    title: 'Birkin 30',
    category: 'Çanta',
    key: 'canta',
  },
  {
    image: require('@/assets/images/home/ayakkabi-1.jpg'),
    fit: 'contain',
    background: '#f8f7f5',
    title: 'Opyum Sandalet',
    category: 'Ayakkabı',
    key: 'ayakkabi',
  },
  {
    image: require('@/assets/images/home/aksesuar-3.jpg'),
    fit: 'contain',
    title: 'Pırlanta Saat',
    category: 'Aksesuar',
    key: 'aksesuar',
  },
  {
    image: require('@/assets/images/home/kadin-ceket-1.jpg'),
    fit: 'cover',
    title: 'Korse Deri Ceket',
    category: 'Kadın',
    key: 'kadin',
    sub: 'ceket',
  },
  {
    image: require('@/assets/images/home/parfum-2.jpg'),
    fit: 'contain',
    title: 'Coco Mademoiselle',
    category: 'Parfüm',
    key: 'parfum',
  },
  {
    image: require('@/assets/images/home/erkek-takim-3.jpg'),
    fit: 'cover',
    title: 'Lacivert Kruvaze',
    category: 'Erkek',
    key: 'erkek',
    sub: 'takim',
  },
];

const TICKER = ['Yeni Sezon', 'İlkbahar / Yaz 2026', "EL'S"];
const WORDS_TOP = ['Zarafet', 'Tutku', 'Lüks', "EL'S"];
const WORDS_BOTTOM = ['Moda', 'Cesaret', 'Stil', "EL'S"];
const CLOSING_TEXTS = ['Zarafet Zamansızdır.', 'Stil Bir Tutumdur.', 'Lüks Bir Duygudur.'];

export default function HomeScreen() {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const heroHeight = Math.round(height * 0.82);
  const [scrolled, setScrolled] = useState(false);
  const isFocused = useIsFocused();

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const next = e.nativeEvent.contentOffset.y > heroHeight - insets.top - 60;
    if (next !== scrolled) setScrolled(next);
  };

  // Cards are narrower than the screen so the next one peeks in, hinting that the row scrolls.
  const featuredWidth = Math.round(width * 0.62);

  return (
    <View style={styles.screen}>
      {/* The header sits on the video until the hero scrolls away, then turns white.
          Mounted only while focused so other tabs fall back to the root's dark style. */}
      {isFocused ? <StatusBar style={scrolled ? 'dark' : 'light'} animated /> : null}
      <ScrollView onScroll={onScroll} scrollEventThrottle={32} contentInsetAdjustmentBehavior="never">
        <HeroSlider slides={HERO_SLIDES} height={heroHeight} />

        {/* Ticker */}
        <View style={styles.ticker}>
          <Marquee duration={20000}>
            {TICKER.map((t) => (
              <View key={t} style={styles.tickerItem}>
                <Text style={styles.tickerText}>{t}</Text>
                <Text style={styles.tickerDiamond}>◆</Text>
              </View>
            ))}
          </Marquee>
        </View>

        {/* Category shortcuts */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.shortcuts}>
          {MAIN_CATEGORIES.map((category) => (
            <Pressable
              key={category.key}
              onPress={() => openCategory(category.key)}
              style={({ pressed }) => [styles.shortcut, pressed && styles.pressed]}>
              <View
                style={[
                  styles.shortcutCircle,
                  { backgroundColor: category.imageBackground ?? Colors.white },
                ]}>
                <Image
                  source={category.image}
                  style={category.imageFit === 'contain' ? styles.shortcutContain : StyleSheet.absoluteFill}
                  contentFit={category.imageFit}
                  contentPosition={category.imageFit === 'cover' ? 'top' : 'center'}
                />
              </View>
              <Text style={styles.shortcutLabel}>{category.name}</Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* Split banner */}
        <View style={styles.split}>
          {SPLIT_BANNER.map((item) => (
            <Pressable key={item.key} style={styles.splitItem} onPress={() => openCategory(item.key)}>
              <Image
                source={item.image}
                style={StyleSheet.absoluteFill}
                contentFit="cover"
                contentPosition="top"
              />
              <LinearGradient colors={['transparent', 'rgba(0,0,0,0.55)']} style={StyleSheet.absoluteFill} />
              <View style={styles.splitContent}>
                <Text style={styles.splitSub}>İlkbahar / Yaz 2026</Text>
                <Text style={styles.splitLabel}>{item.label}</Text>
                <View style={styles.linkRow}>
                  <Text style={styles.linkText}>Keşfet</Text>
                  <Feather name="arrow-right" size={11} color={Colors.white} />
                </View>
              </View>
            </Pressable>
          ))}
        </View>

        {/* Statement */}
        <View style={styles.statement}>
          <Eyebrow style={styles.statementEyebrow}>EL&apos;S — Manifesto</Eyebrow>
          <Text style={styles.quote}>&ldquo;Moda geçer, stil kalır.&rdquo;</Text>
          <View style={styles.rule} />
        </View>

        {/* Featured carousel */}
        <View style={styles.featured}>
          <View style={styles.featuredHeader}>
            <View>
              <Eyebrow>Seçkiler</Eyebrow>
              <Text style={styles.sectionTitle}>Bu Sezonun Parçaları</Text>
            </View>
            <Pressable onPress={() => router.navigate('/shop')} hitSlop={10}>
              <Text style={styles.seeAll}>Tümü</Text>
            </Pressable>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            decelerationRate="fast"
            snapToInterval={featuredWidth + 12}
            contentContainerStyle={styles.featuredRow}>
            {FEATURED.map((item) => (
              <Pressable
                key={item.title}
                style={{ width: featuredWidth }}
                onPress={() => openCategory(item.key, item.sub)}>
                <View style={[styles.featuredImage, { backgroundColor: item.background ?? Colors.white }]}>
                  <Image
                    source={item.image}
                    style={item.fit === 'contain' ? styles.featuredContain : StyleSheet.absoluteFill}
                    contentFit={item.fit}
                    contentPosition={item.fit === 'cover' ? 'top' : 'center'}
                  />
                </View>
                <Text style={styles.featuredCategory}>{item.category}</Text>
                <Text style={styles.featuredTitle}>{item.title}</Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        {/* Full banner */}
        <Pressable style={styles.banner} onPress={() => openCategory('kadin', 'bluz')}>
          <Image
            source={require('@/assets/images/home/kadin-bluz-1.jpg')}
            style={StyleSheet.absoluteFill}
            contentFit="cover"
            contentPosition="top"
          />
          <View style={styles.bannerOverlay} />
          <View style={styles.bannerContent}>
            <Text style={styles.splitSub}>Yeni Koleksiyon</Text>
            <Text style={styles.bannerTitle}>Kadın Bluz{'\n'}& Gömlek</Text>
            <View style={styles.linkRow}>
              <Text style={styles.linkText}>Koleksiyonu Gör</Text>
              <Feather name="arrow-right" size={11} color={Colors.white} />
            </View>
          </View>
        </Pressable>

        {/* Word marquee */}
        <View style={styles.words}>
          <Marquee duration={35000}>
            {WORDS_TOP.map((w, i) => (
              <View key={w} style={styles.wordItem}>
                <Text style={[styles.word, i % 2 === 1 && styles.wordMuted]}>{w}</Text>
                <Text style={styles.wordDiamond}>◆</Text>
              </View>
            ))}
          </Marquee>
          <Marquee duration={28000} reverse>
            {WORDS_BOTTOM.map((w, i) => (
              <View key={w} style={styles.wordItem}>
                <Text style={[styles.word, i % 2 === 0 && styles.wordMuted]}>{w}</Text>
                <Text style={styles.wordDiamond}>◆</Text>
              </View>
            ))}
          </Marquee>
        </View>

        {/* Closing */}
        <View style={styles.closing}>
          <Text style={styles.closingSub}>İlkbahar / Yaz 2026</Text>
          <Typewriter texts={CLOSING_TEXTS} style={styles.closingText} />
          <View style={styles.closingRule} />
        </View>
      </ScrollView>

      {/* Floating header */}
      <View
        style={[styles.header, { paddingTop: insets.top + 10 }, scrolled && styles.headerScrolled]}
        pointerEvents="box-none">
        <MenuButton
          color={scrolled ? Colors.black : Colors.white}
          style={[styles.headerMenu, { top: insets.top + 14 }]}
        />
        <Text style={[styles.logo, scrolled && styles.logoScrolled]}>EL&apos;S</Text>
        <Pressable
          onPress={() => router.navigate('/shop')}
          hitSlop={10}
          style={[styles.headerIcon, { top: insets.top + 14 }]}
          accessibilityLabel="Ara">
          <Feather name="search" size={20} color={scrolled ? Colors.black : Colors.white} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
    paddingBottom: 12,
  },
  headerScrolled: {
    backgroundColor: 'rgba(255,255,255,0.97)',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.neutral200,
  },
  logo: {
    fontFamily: Fonts.serif,
    fontSize: 24,
    letterSpacing: tracking(24, 0.12),
    color: Colors.white,
  },
  logoScrolled: {
    color: Colors.black,
  },
  headerIcon: {
    position: 'absolute',
    right: 20,
  },
  headerMenu: {
    position: 'absolute',
    left: 20,
  },
  pressed: {
    opacity: 0.6,
  },
  shortcuts: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    gap: 16,
  },
  shortcut: {
    alignItems: 'center',
    gap: 8,
    width: 68,
  },
  shortcutCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    overflow: 'hidden',
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.neutral200,
  },
  shortcutContain: {
    ...StyleSheet.absoluteFill,
    margin: 9,
  },
  shortcutLabel: {
    fontFamily: Fonts.regular,
    fontSize: 11,
    color: Colors.neutral700,
  },
  ticker: {
    backgroundColor: Colors.black,
    paddingVertical: 12,
  },
  tickerItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tickerText: {
    fontFamily: Fonts.regular,
    fontSize: 10,
    letterSpacing: tracking(10, 0.4),
    color: 'rgba(255,255,255,0.45)',
    textTransform: 'uppercase',
    marginHorizontal: 12,
  },
  tickerDiamond: {
    fontSize: 8,
    color: 'rgba(255,255,255,0.2)',
    marginHorizontal: 12,
  },
  split: {
    flexDirection: 'row',
  },
  splitItem: {
    flex: 1,
    aspectRatio: 3 / 4.6,
    overflow: 'hidden',
    backgroundColor: Colors.neutral100,
  },
  splitContent: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 28,
  },
  splitSub: {
    fontFamily: Fonts.regular,
    fontSize: 10,
    letterSpacing: tracking(10, 0.35),
    color: 'rgba(255,255,255,0.7)',
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  splitLabel: {
    fontFamily: Fonts.serif,
    fontSize: 26,
    letterSpacing: tracking(26, 0.12),
    color: Colors.white,
    marginBottom: 12,
  },
  linkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.5)',
    paddingBottom: 2,
  },
  linkText: {
    fontFamily: Fonts.regular,
    fontSize: 10,
    letterSpacing: tracking(10, 0.3),
    color: Colors.white,
    textTransform: 'uppercase',
  },
  statement: {
    paddingVertical: 56,
    paddingHorizontal: Spacing.lg,
    alignItems: 'center',
  },
  statementEyebrow: {
    color: Colors.neutral300,
    letterSpacing: tracking(10, 0.5),
    marginBottom: Spacing.lg,
  },
  quote: {
    fontFamily: Fonts.serif,
    fontSize: 24,
    lineHeight: 36,
    color: Colors.ink,
    textAlign: 'center',
  },
  rule: {
    width: 48,
    height: 1,
    backgroundColor: Colors.neutral200,
    marginTop: 40,
  },
  featured: {
    paddingBottom: 56,
  },
  featuredHeader: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: Spacing.lg,
  },
  seeAll: {
    fontFamily: Fonts.medium,
    fontSize: 11,
    letterSpacing: tracking(11, 0.2),
    textTransform: 'uppercase',
    color: Colors.black,
    textDecorationLine: 'underline',
    marginBottom: 6,
  },
  featuredRow: {
    paddingHorizontal: 20,
    gap: 12,
  },
  sectionTitle: {
    fontFamily: Fonts.serif,
    fontSize: 24,
    letterSpacing: tracking(24, 0.04),
    color: Colors.ink,
    marginTop: 6,
  },
  featuredImage: {
    aspectRatio: 3 / 4,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.neutral100,
    overflow: 'hidden',
    marginBottom: 12,
  },
  featuredContain: {
    ...StyleSheet.absoluteFill,
    margin: 16,
  },
  featuredCategory: {
    fontFamily: Fonts.regular,
    fontSize: 10,
    letterSpacing: tracking(10, 0.3),
    color: Colors.neutral400,
    textTransform: 'uppercase',
  },
  featuredTitle: {
    fontFamily: Fonts.serif,
    fontSize: 16,
    color: Colors.ink,
    marginTop: 2,
  },
  banner: {
    height: 360,
    overflow: 'hidden',
    justifyContent: 'center',
  },
  bannerOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  bannerContent: {
    paddingHorizontal: Spacing.lg,
    alignItems: 'flex-start',
  },
  bannerTitle: {
    fontFamily: Fonts.serif,
    fontSize: 30,
    lineHeight: 38,
    letterSpacing: tracking(30, 0.04),
    color: Colors.white,
    marginBottom: Spacing.lg,
  },
  words: {
    paddingVertical: 40,
    gap: 12,
    backgroundColor: Colors.neutral50,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: Colors.neutral100,
  },
  wordItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  word: {
    fontFamily: Fonts.serif,
    fontSize: 34,
    color: Colors.neutral800,
    marginHorizontal: 20,
  },
  wordMuted: {
    fontFamily: Fonts.serifItalic,
    color: Colors.neutral300,
  },
  wordDiamond: {
    fontSize: 14,
    color: Colors.neutral300,
    marginHorizontal: 20,
  },
  closing: {
    backgroundColor: Colors.black,
    paddingVertical: 80,
    paddingHorizontal: Spacing.lg,
    alignItems: 'center',
  },
  closingSub: {
    fontFamily: Fonts.regular,
    fontSize: 9,
    letterSpacing: tracking(9, 0.6),
    color: 'rgba(255,255,255,0.4)',
    textTransform: 'uppercase',
    marginBottom: 32,
  },
  closingText: {
    fontFamily: Fonts.serif,
    fontSize: 28,
    letterSpacing: tracking(28, 0.04),
    color: Colors.white,
    textAlign: 'center',
    minHeight: 40,
    marginBottom: 32,
  },
  closingRule: {
    width: 40,
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
});
