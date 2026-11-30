import { Feather, Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Text } from '@/components/text';
import { Button } from '@/components/ui';
import { Colors, Fonts, Spacing, tracking } from '@/constants/theme';
import { supabase } from '@/lib/supabase';
import type { Review } from '@/lib/types';

const RATING_LABELS = ['', 'Hiç beğenmedim', 'Beğenmedim', 'İdare eder', 'Beğendim', 'Bayıldım'];

interface ReviewFormSheetProps {
  productId: string;
  visible: boolean;
  onClose: () => void;
  onSubmitted: (review: Review) => void;
}

/** Review form in a sheet, instead of the web's always-open inline form. */
export function ReviewFormSheet({ productId, visible, onClose, onSubmitted }: ReviewFormSheetProps) {
  const insets = useSafeAreaInsets();
  const [form, setForm] = useState({ name: '', rating: 0, comment: '' });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canSubmit = !!(form.name.trim() && form.rating && form.comment.trim());

  // Same insert as the web's ProductDetailView.
  const submit = async () => {
    if (!canSubmit) return;
    setSubmitting(true);
    setError(null);
    const { data, error: insertError } = await supabase
      .from('reviews')
      .insert({
        product_id: productId,
        name: form.name.trim(),
        rating: form.rating,
        comment: form.comment.trim(),
      })
      .select()
      .single();
    setSubmitting(false);

    if (insertError || !data) {
      setError('Yorumunuz gönderilemedi. Lütfen tekrar deneyin.');
      return;
    }
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setForm({ name: '', rating: 0, comment: '' });
    onSubmitted(data as Review);
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet" onRequestClose={onClose}>
      <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.header}>
          <Text style={styles.title}>Yorum Yaz</Text>
          <Pressable onPress={onClose} hitSlop={10} accessibilityLabel="Kapat">
            <Feather name="x" size={20} color={Colors.black} />
          </Pressable>
        </View>

        <ScrollView
          contentContainerStyle={[styles.body, { paddingBottom: insets.bottom + Spacing.lg }]}
          keyboardShouldPersistTaps="handled">
          <Text style={styles.label}>Puanınız</Text>
          <View style={styles.ratingRow}>
            {[1, 2, 3, 4, 5].map((s) => (
              <Pressable
                key={s}
                onPress={() => {
                  Haptics.selectionAsync();
                  setForm((f) => ({ ...f, rating: s }));
                }}
                hitSlop={6}>
                <Ionicons
                  name={s <= form.rating ? 'star' : 'star-outline'}
                  size={34}
                  color={s <= form.rating ? Colors.ink : Colors.neutral300}
                />
              </Pressable>
            ))}
          </View>
          <Text style={styles.ratingLabel}>{RATING_LABELS[form.rating] || 'Dokunarak puan verin'}</Text>

          <Text style={styles.label}>Ad Soyad</Text>
          <TextInput
            value={form.name}
            onChangeText={(name) => setForm((f) => ({ ...f, name }))}
            placeholder="Adınızı girin"
            placeholderTextColor={Colors.neutral300}
            style={styles.input}
            autoComplete="name"
            textContentType="name"
          />

          <Text style={styles.label}>Yorumunuz</Text>
          <TextInput
            value={form.comment}
            onChangeText={(comment) => setForm((f) => ({ ...f, comment }))}
            placeholder="Ürün hakkındaki düşüncelerinizi paylaşın..."
            placeholderTextColor={Colors.neutral300}
            multiline
            style={[styles.input, styles.textarea]}
          />

          {error ? <Text style={styles.error}>{error}</Text> : null}

          <Button
            label="Gönder"
            onPress={submit}
            loading={submitting}
            disabled={!canSubmit}
            style={styles.submit}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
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
  title: {
    fontFamily: Fonts.medium,
    fontSize: 13,
    letterSpacing: tracking(13, 0.25),
    textTransform: 'uppercase',
    color: Colors.black,
  },
  body: {
    padding: Spacing.lg,
  },
  label: {
    fontFamily: Fonts.regular,
    fontSize: 11,
    letterSpacing: tracking(11, 0.2),
    textTransform: 'uppercase',
    color: Colors.neutral500,
    marginTop: Spacing.lg,
    marginBottom: 8,
  },
  ratingRow: {
    flexDirection: 'row',
    gap: 10,
  },
  ratingLabel: {
    fontFamily: Fonts.light,
    fontSize: 13,
    color: Colors.neutral500,
    marginTop: 8,
  },
  input: {
    fontFamily: Fonts.regular,
    fontSize: 15,
    color: Colors.ink,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral200,
    paddingVertical: 10,
  },
  textarea: {
    minHeight: 110,
    textAlignVertical: 'top',
  },
  error: {
    fontFamily: Fonts.regular,
    fontSize: 12,
    color: Colors.red,
    marginTop: Spacing.md,
  },
  submit: {
    marginTop: Spacing.xl,
  },
});
