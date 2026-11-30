import { Feather } from '@expo/vector-icons';
import { Href, router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { BackHandler, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeInUp, FadeOut } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Text } from '@/components/text';
import { Colors, Fonts, Spacing, tracking } from '@/constants/theme';
import { useAuth } from '@/context/auth-context';
import { MAIN_CATEGORIES } from '@/lib/categories';

const STAGGER = 70;

/** Each item drops in from above, one after another. */
const dropIn = (index: number, baseDelay = 120) =>
  FadeInUp.delay(baseDelay + index * STAGGER)
    .duration(450)
    .withInitialValues({ opacity: 0, transform: [{ translateY: -36 }] });

/** Full-screen navigation menu, the app's version of the web navbar's mobile menu. */
export function SideMenu({ onClose }: { onClose: () => void }) {
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const [expanded, setExpanded] = useState<string | null>(null);

  // Android back button closes the menu instead of leaving the screen.
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      onClose();
      return true;
    });
    return () => sub.remove();
  }, [onClose]);

  const go = (href: Href, push = false) => {
    onClose();
    if (push) router.push(href);
    else router.navigate(href);
  };

  const openCategory = (key: string, sub?: string) =>
    go({ pathname: '/category/[key]', params: sub ? { key, sub } : { key } }, true);

  const links: { label: string; onPress: () => void }[] = [
    { label: 'Favorilerim', onPress: () => go('/favorites') },
    { label: 'Sepetim', onPress: () => go('/cart') },
    user
      ? { label: 'Hesabım', onPress: () => go('/account') }
      : { label: 'Giriş Yap / Kayıt Ol', onPress: () => go('/auth', true) },
    { label: 'Kullanım Koşulları', onPress: () => go('/terms', true) },
  ];
  const linksDelay = 120 + MAIN_CATEGORIES.length * STAGGER;

  return (
    <Animated.View
      entering={FadeIn.duration(250)}
      exiting={FadeOut.duration(220)}
      style={[styles.overlay, { paddingTop: insets.top }]}>
      <StatusBar style="light" />

      <Animated.View entering={FadeIn.delay(80).duration(300)} style={styles.header}>
        <Text style={styles.logo}>EL&apos;S</Text>
        <Pressable onPress={onClose} hitSlop={14} accessibilityLabel="Kapat">
          <Feather name="x" size={26} color={Colors.white} />
        </Pressable>
      </Animated.View>

      <ScrollView
        contentContainerStyle={[styles.body, { paddingBottom: insets.bottom + Spacing.xl }]}
        showsVerticalScrollIndicator={false}>
        {MAIN_CATEGORIES.map((category, index) => {
          const hasSubs = category.subcategories.length > 0;
          const isOpen = expanded === category.key;
          return (
            <Animated.View key={category.key} entering={dropIn(index)}>
              <Pressable
                onPress={() =>
                  hasSubs ? setExpanded(isOpen ? null : category.key) : openCategory(category.key)
                }
                style={({ pressed }) => [styles.categoryRow, pressed && styles.pressed]}>
                <Text style={styles.categoryText}>{category.name}</Text>
                {hasSubs ? (
                  <Feather name={isOpen ? 'minus' : 'plus'} size={22} color={Colors.neutral400} />
                ) : null}
              </Pressable>

              {hasSubs && isOpen ? (
                <View style={styles.subList}>
                  {[{ slug: undefined, name: `Tüm ${category.name}` }, ...category.subcategories].map(
                    (sub, subIndex) => (
                      <Animated.View key={sub.slug ?? 'all'} entering={dropIn(subIndex, 0)}>
                        <Pressable
                          onPress={() => openCategory(category.key, sub.slug)}
                          style={({ pressed }) => [styles.subRow, pressed && styles.pressed]}>
                          <Text style={[styles.subText, !sub.slug && styles.subTextAll]}>{sub.name}</Text>
                        </Pressable>
                      </Animated.View>
                    )
                  )}
                </View>
              ) : null}
            </Animated.View>
          );
        })}

        <Animated.View entering={dropIn(0, linksDelay)} style={styles.divider} />

        {links.map((link, index) => (
          <Animated.View key={link.label} entering={dropIn(index + 1, linksDelay)}>
            <Pressable
              onPress={link.onPress}
              style={({ pressed }) => [styles.link, pressed && styles.pressed]}>
              <Text style={styles.linkText}>{link.label}</Text>
            </Pressable>
          </Animated.View>
        ))}

        <Animated.View entering={dropIn(links.length + 1, linksDelay)}>
          <Text style={styles.footer}>© 2026 EL&apos;S — Luxury Fashion & Lifestyle</Text>
        </Animated.View>
      </ScrollView>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: Colors.black,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingVertical: 16,
  },
  logo: {
    fontFamily: Fonts.serif,
    fontSize: 26,
    letterSpacing: tracking(26, 0.12),
    color: Colors.white,
  },
  body: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
  },
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  categoryText: {
    fontFamily: Fonts.serif,
    fontSize: 34,
    letterSpacing: tracking(34, 0.02),
    color: Colors.white,
  },
  pressed: {
    opacity: 0.5,
  },
  subList: {
    paddingLeft: 4,
    paddingBottom: Spacing.sm,
  },
  subRow: {
    paddingVertical: 9,
  },
  subText: {
    fontFamily: Fonts.light,
    fontSize: 16,
    color: Colors.neutral400,
  },
  subTextAll: {
    fontFamily: Fonts.regular,
    color: Colors.white,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.15)',
    marginTop: Spacing.lg,
    marginBottom: Spacing.md,
  },
  link: {
    paddingVertical: 11,
  },
  linkText: {
    fontFamily: Fonts.regular,
    fontSize: 12,
    letterSpacing: tracking(12, 0.25),
    textTransform: 'uppercase',
    color: Colors.neutral300,
  },
  footer: {
    fontFamily: Fonts.regular,
    fontSize: 10,
    letterSpacing: tracking(10, 0.3),
    color: Colors.neutral600,
    marginTop: Spacing.xl,
  },
});
