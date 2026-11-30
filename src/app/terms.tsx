import { Linking, ScrollView, StyleSheet, View } from 'react-native';

import { Text } from '@/components/text';
import { Eyebrow } from '@/components/ui';
import { Colors, Fonts, Spacing, tracking } from '@/constants/theme';

const GITHUB_URL = 'https://github.com/codedbyelif';

function Link({ children }: { children: string }) {
  return (
    <Text style={styles.link} onPress={() => Linking.openURL(GITHUB_URL)}>
      {children}
    </Text>
  );
}

// Same content as the web's /kullanim-kosullari page.
export default function TermsScreen() {
  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      contentInsetAdjustmentBehavior="automatic">
      <Eyebrow>Yasal</Eyebrow>
      <Text style={styles.title}>Kullanım Koşulları</Text>

      <View style={styles.section}>
        <Text style={styles.heading}>1. Açık Kaynak Proje</Text>
        <Text style={styles.body}>
          Bu platform açık kaynaklı bir projedir. Kaynak koduna <Link>github.com/codedbyelif</Link> adresinden
          ulaşabilirsiniz.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.heading}>2. Telif Hakkı</Text>
        <Text style={styles.body}>
          Bu proje <Text style={styles.strong}>Elif Kaynar</Text> tarafından tasarlanmış ve geliştirilmiştir.
          Tüm tasarım, kod ve içerik hakları saklıdır. Projeyi kullanmak, kopyalamak veya dağıtmak için
          önceden yazılı izin almanız gerekmektedir.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.heading}>3. İzin Talebi</Text>
        <Text style={styles.body}>
          Bu projeyi ticari veya kişisel amaçlarla kullanmak istiyorsanız lütfen <Link>GitHub</Link> üzerinden
          iletişime geçin. İzinsiz kullanım hukuki sonuçlar doğurabilir.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.heading}>4. Sorumluluk Reddi</Text>
        <Text style={styles.body}>
          Platform eğitim ve portföy amaçlı geliştirilmiştir. Gerçek bir satış platformu değildir. Olası
          hatalar veya veri kayıpları için sorumluluk kabul edilmez.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.heading}>5. Değişiklikler</Text>
        <Text style={styles.body}>
          Bu koşullar önceden bildirim yapılmaksızın değiştirilebilir. Güncel koşullar her zaman bu sayfada
          yayınlanır.
        </Text>
      </View>

      <Text style={styles.footer}>© 2026 EL&apos;S — Elif Kaynar</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  content: {
    padding: Spacing.lg,
    paddingBottom: Spacing.xxl,
  },
  title: {
    fontFamily: Fonts.serif,
    fontSize: 30,
    color: Colors.ink,
    marginTop: 10,
    marginBottom: Spacing.xl,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  heading: {
    fontFamily: Fonts.regular,
    fontSize: 11,
    letterSpacing: tracking(11, 0.3),
    textTransform: 'uppercase',
    color: Colors.neutral800,
    marginBottom: 10,
  },
  body: {
    fontFamily: Fonts.light,
    fontSize: 14,
    lineHeight: 23,
    color: Colors.neutral500,
  },
  strong: {
    fontFamily: Fonts.medium,
    color: Colors.neutral700,
  },
  link: {
    color: Colors.ink,
    textDecorationLine: 'underline',
  },
  footer: {
    fontFamily: Fonts.regular,
    fontSize: 11,
    color: Colors.neutral400,
    marginTop: Spacing.lg,
    paddingTop: Spacing.lg,
    borderTopWidth: 1,
    borderTopColor: Colors.neutral100,
  },
});
