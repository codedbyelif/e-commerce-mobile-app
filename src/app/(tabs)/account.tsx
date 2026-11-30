import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { ComponentProps } from 'react';
import { Alert, Linking, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Text } from '@/components/text';
import { Button, Eyebrow, TabTitle } from '@/components/ui';
import { Colors, Fonts, Spacing, tracking } from '@/constants/theme';
import { useAuth } from '@/context/auth-context';

function MenuRow({
  icon,
  label,
  onPress,
}: {
  icon: ComponentProps<typeof Feather>['name'];
  label: string;
  onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}>
      <Feather name={icon} size={17} color={Colors.neutral700} />
      <Text style={styles.rowLabel}>{label}</Text>
      <Feather name="chevron-right" size={16} color={Colors.neutral300} />
    </Pressable>
  );
}

export default function AccountScreen() {
  const insets = useSafeAreaInsets();
  const { user, signOut } = useAuth();
  const fullName = (user?.user_metadata?.full_name as string | undefined) || undefined;

  const confirmSignOut = () =>
    Alert.alert('Çıkış Yap', 'Hesabınızdan çıkmak istediğinize emin misiniz?', [
      { text: 'Vazgeç', style: 'cancel' },
      { text: 'Çıkış Yap', style: 'destructive', onPress: signOut },
    ]);

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + Spacing.md }]}>
      <TabTitle>Hesabım</TabTitle>

      {user ? (
        <View style={styles.profile}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{(fullName ?? user.email ?? '?').charAt(0).toUpperCase()}</Text>
          </View>
          <View style={styles.profileText}>
            <Text style={styles.greeting}>Hoş geldiniz{fullName ? `, ${fullName}` : ''}</Text>
            <Text style={styles.email}>{user.email}</Text>
          </View>
        </View>
      ) : (
        <View style={styles.guest}>
          <Text style={styles.guestTitle}>Hoş Geldiniz</Text>
          <Text style={styles.guestText}>
            Favorilerinizi kaydetmek ve sepetinize ürün eklemek için EL&apos;S hesabınıza giriş yapın.
          </Text>
          <Button label="Giriş Yap" onPress={() => router.push('/auth')} />
          <Button
            label="Kayıt Ol"
            variant="outline"
            onPress={() => router.push({ pathname: '/auth', params: { tab: 'register' } })}
          />
        </View>
      )}

      <Eyebrow style={styles.sectionLabel}>Alışveriş</Eyebrow>
      <View style={styles.menu}>
        <MenuRow icon="heart" label="Favorilerim" onPress={() => router.navigate('/favorites')} />
        <MenuRow icon="shopping-bag" label="Sepetim" onPress={() => router.navigate('/cart')} />
        <MenuRow icon="grid" label="Kategoriler" onPress={() => router.navigate('/shop')} />
      </View>

      <Eyebrow style={styles.sectionLabel}>Bilgi</Eyebrow>
      <View style={styles.menu}>
        <MenuRow icon="file-text" label="Kullanım Koşulları" onPress={() => router.push('/terms')} />
        <MenuRow
          icon="github"
          label="codedbyelif"
          onPress={() => Linking.openURL('https://github.com/codedbyelif')}
        />
      </View>

      {user ? (
        <Pressable onPress={confirmSignOut} style={styles.signOut}>
          <Feather name="log-out" size={16} color={Colors.neutral500} />
          <Text style={styles.signOutText}>Çıkış Yap</Text>
        </Pressable>
      ) : null}

      <Text style={styles.footer}>EL&apos;S — Luxury Fashion & Lifestyle</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: Spacing.xxl,
  },
  profile: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    marginTop: Spacing.lg,
    paddingVertical: Spacing.lg,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: Colors.neutral100,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: Colors.black,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontFamily: Fonts.serif,
    fontSize: 22,
    color: Colors.white,
  },
  profileText: {
    flex: 1,
    gap: 2,
  },
  greeting: {
    fontFamily: Fonts.serif,
    fontSize: 18,
    color: Colors.ink,
  },
  email: {
    fontFamily: Fonts.light,
    fontSize: 12,
    color: Colors.neutral500,
  },
  guest: {
    marginTop: Spacing.lg,
    padding: Spacing.lg,
    backgroundColor: Colors.neutral50,
    gap: 12,
  },
  guestTitle: {
    fontFamily: Fonts.serif,
    fontSize: 22,
    color: Colors.ink,
  },
  guestText: {
    fontFamily: Fonts.light,
    fontSize: 13,
    lineHeight: 20,
    color: Colors.neutral500,
    marginBottom: 4,
  },
  sectionLabel: {
    marginTop: Spacing.xl,
    marginBottom: Spacing.sm,
  },
  menu: {
    borderTopWidth: 1,
    borderTopColor: Colors.neutral100,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral100,
  },
  rowPressed: {
    opacity: 0.6,
  },
  rowLabel: {
    flex: 1,
    fontFamily: Fonts.regular,
    fontSize: 14,
    color: Colors.ink,
  },
  signOut: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: Spacing.xl,
    paddingVertical: 12,
  },
  signOutText: {
    fontFamily: Fonts.regular,
    fontSize: 12,
    letterSpacing: tracking(12, 0.15),
    color: Colors.neutral500,
    textTransform: 'uppercase',
  },
  footer: {
    fontFamily: Fonts.regular,
    fontSize: 9,
    letterSpacing: tracking(9, 0.4),
    color: Colors.neutral300,
    textTransform: 'uppercase',
    textAlign: 'center',
    marginTop: Spacing.xxl,
  },
});
