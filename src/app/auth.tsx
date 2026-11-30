import { Feather } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { ComponentProps, useEffect, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  TextInputProps,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Text } from '@/components/text';
import { Button } from '@/components/ui';
import { Colors, Fonts, Spacing, tracking } from '@/constants/theme';
import { useAuth } from '@/context/auth-context';

type Tab = 'login' | 'register';

function Field({
  label,
  icon,
  secure,
  ...inputProps
}: { label: string; icon: ComponentProps<typeof Feather>['name']; secure?: boolean } & TextInputProps) {
  const [visible, setVisible] = useState(false);
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.inputRow}>
        <Feather name={icon} size={16} color={Colors.neutral300} />
        <TextInput
          {...inputProps}
          secureTextEntry={secure && !visible}
          placeholderTextColor={Colors.neutral300}
          style={styles.input}
        />
        {secure ? (
          <Pressable onPress={() => setVisible((v) => !v)} hitSlop={10}>
            <Feather name={visible ? 'eye-off' : 'eye'} size={16} color={Colors.neutral300} />
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

export default function AuthScreen() {
  const params = useLocalSearchParams<{ message?: string; tab?: Tab }>();
  const insets = useSafeAreaInsets();
  const { user, signIn, signUp } = useAuth();

  // Like the web, a "please sign in" prompt opens on the register tab.
  const [tab, setTab] = useState<Tab>(params.tab ?? (params.message ? 'register' : 'login'));
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (user && router.canGoBack()) router.back();
  }, [user]);

  const switchTab = (next: Tab) => {
    setTab(next);
    setError(null);
  };

  const handleLogin = async () => {
    if (!email || !password) return;
    setLoading(true);
    setError(null);
    const message = await signIn(email, password);
    if (message) setError(message);
    setLoading(false);
  };

  const handleRegister = async () => {
    if (!fullName || !email || !password) return;
    if (password !== passwordConfirm) {
      setError('Şifreler eşleşmiyor.');
      return;
    }
    setLoading(true);
    setError(null);
    const result = await signUp(email, password, fullName);
    setLoading(false);
    if (result.error) {
      setError(result.error);
    } else if (result.needsConfirmation) {
      Alert.alert('Kayıt başarılı!', 'Lütfen e-postanızı onaylayın.');
      setTab('login');
      setPassword('');
      setPasswordConfirm('');
      setFullName('');
    }
  };

  return (
    <View style={styles.screen}>
      <View style={[styles.header, Platform.OS === 'android' && { paddingTop: insets.top + 20 }]}>
        <Text style={styles.headerTitle}>Hesabım</Text>
        <Pressable onPress={() => router.back()} hitSlop={10} accessibilityLabel="Kapat">
          <Feather name="x" size={20} color={Colors.black} />
        </Pressable>
      </View>

      <View style={styles.tabs}>
        {(['login', 'register'] as const).map((t) => (
          <Pressable key={t} onPress={() => switchTab(t)} style={[styles.tab, tab === t && styles.tabActive]}>
            <Text style={[styles.tabText, tab === t && styles.tabTextActive]}>
              {t === 'login' ? 'Giriş Yap' : 'Kayıt Ol'}
            </Text>
          </Pressable>
        ))}
      </View>

      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          contentContainerStyle={[styles.body, { paddingBottom: insets.bottom + Spacing.xl }]}
          keyboardShouldPersistTaps="handled">
          {params.message ? (
            <View style={styles.prompt}>
              <Feather name="user" size={14} color={Colors.white} />
              <Text style={styles.promptText}>{params.message}</Text>
            </View>
          ) : null}

          <Text style={styles.title}>{tab === 'login' ? 'Hoş Geldiniz' : 'Kayıt Ol'}</Text>
          <Text style={styles.subtitle}>
            {tab === 'login' ? "EL'S hesabınıza giriş yapın" : "EL'S dünyasına katılın"}
          </Text>

          {error ? (
            <View style={styles.error}>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          ) : null}

          {tab === 'register' ? (
            <Field
              label="Ad Soyad"
              icon="user"
              value={fullName}
              onChangeText={setFullName}
              placeholder="Adınız Soyadınız"
              autoComplete="name"
              textContentType="name"
            />
          ) : null}
          <Field
            label="E-posta"
            icon="mail"
            value={email}
            onChangeText={setEmail}
            placeholder="ornek@email.com"
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
            textContentType="emailAddress"
          />
          <Field
            label="Şifre"
            icon="lock"
            secure
            value={password}
            onChangeText={setPassword}
            placeholder="••••••••"
            autoComplete={tab === 'login' ? 'current-password' : 'new-password'}
            textContentType={tab === 'login' ? 'password' : 'newPassword'}
          />
          {tab === 'register' ? (
            <Field
              label="Şifre Tekrar"
              icon="lock"
              secure
              value={passwordConfirm}
              onChangeText={setPasswordConfirm}
              placeholder="••••••••"
              autoComplete="new-password"
              textContentType="newPassword"
            />
          ) : null}

          <Button
            label={tab === 'login' ? 'Giriş Yap' : 'Kayıt Ol'}
            onPress={tab === 'login' ? handleLogin : handleRegister}
            loading={loading}
            style={styles.submit}
          />

          <Text style={styles.legal}>
            {tab === 'login' ? 'Giriş yaparak ' : 'Kayıt olarak '}
            <Text style={styles.legalLink} onPress={() => router.push('/terms')}>
              kullanım koşullarını
            </Text>{' '}
            kabul etmiş olursunuz.
          </Text>

          <Text style={styles.switchText}>
            {tab === 'login' ? 'Hesabınız yok mu? ' : 'Zaten hesabınız var mı? '}
            <Text style={styles.switchLink} onPress={() => switchTab(tab === 'login' ? 'register' : 'login')}>
              {tab === 'login' ? 'Kayıt Ol' : 'Giriş Yap'}
            </Text>
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  flex: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral100,
  },
  headerTitle: {
    fontFamily: Fonts.medium,
    fontSize: 13,
    letterSpacing: tracking(13, 0.25),
    textTransform: 'uppercase',
    color: Colors.black,
  },
  tabs: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral100,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabActive: {
    borderBottomColor: Colors.black,
  },
  tabText: {
    fontFamily: Fonts.medium,
    fontSize: 11,
    letterSpacing: tracking(11, 0.2),
    textTransform: 'uppercase',
    color: Colors.neutral400,
  },
  tabTextActive: {
    color: Colors.black,
  },
  body: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xl,
  },
  prompt: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Colors.ink,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: Spacing.lg,
  },
  promptText: {
    flex: 1,
    fontFamily: Fonts.regular,
    fontSize: 11,
    letterSpacing: tracking(11, 0.05),
    color: Colors.white,
  },
  title: {
    fontFamily: Fonts.serif,
    fontSize: 26,
    letterSpacing: tracking(26, 0.04),
    color: Colors.ink,
    marginBottom: 6,
  },
  subtitle: {
    fontFamily: Fonts.light,
    fontSize: 12,
    color: Colors.neutral400,
    marginBottom: Spacing.xl,
  },
  error: {
    backgroundColor: Colors.redSoft,
    borderWidth: 1,
    borderColor: '#fee2e2',
    padding: 12,
    marginBottom: Spacing.md,
  },
  errorText: {
    fontFamily: Fonts.regular,
    fontSize: 11,
    color: Colors.red,
  },
  field: {
    marginBottom: 20,
  },
  label: {
    fontFamily: Fonts.regular,
    fontSize: 10,
    letterSpacing: tracking(10, 0.2),
    textTransform: 'uppercase',
    color: Colors.neutral500,
    marginBottom: 8,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral200,
  },
  input: {
    flex: 1,
    fontFamily: Fonts.regular,
    fontSize: 14,
    color: Colors.ink,
    paddingVertical: 10,
  },
  submit: {
    marginTop: Spacing.sm,
  },
  legal: {
    fontFamily: Fonts.light,
    fontSize: 11,
    lineHeight: 17,
    color: Colors.neutral400,
    marginTop: Spacing.md,
  },
  legalLink: {
    textDecorationLine: 'underline',
  },
  switchText: {
    fontFamily: Fonts.regular,
    fontSize: 12,
    color: Colors.neutral400,
    textAlign: 'center',
    marginTop: Spacing.xl,
  },
  switchLink: {
    fontFamily: Fonts.medium,
    color: Colors.black,
  },
});
