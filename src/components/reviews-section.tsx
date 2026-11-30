import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { ReviewFormSheet } from '@/components/review-form-sheet';
import { SkeletonBlock } from '@/components/skeleton';
import { Text } from '@/components/text';
import { Button } from '@/components/ui';
import { Colors, Fonts, Spacing, tracking } from '@/constants/theme';
import { formatDate } from '@/lib/format';
import { supabase } from '@/lib/supabase';
import type { Review } from '@/lib/types';

const PREVIEW_COUNT = 3;

function Stars({
  rating,
  size,
  muted = Colors.neutral200,
}: {
  rating: number;
  size: number;
  muted?: string;
}) {
  return (
    <View style={styles.stars}>
      {[1, 2, 3, 4, 5].map((s) => (
        <Ionicons
          key={s}
          name={s <= rating ? 'star' : 'star-outline'}
          size={size}
          color={s <= rating ? Colors.neutral800 : muted}
        />
      ))}
    </View>
  );
}

export function ReviewsSection({ productId }: { productId: string }) {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    let cancelled = false;
    supabase
      .from('reviews')
      .select('*')
      .eq('product_id', productId)
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        if (cancelled) return;
        setReviews((data as Review[]) ?? []);
        setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [productId]);

  const avgRating = reviews.length ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length : 0;
  const visible = showAll ? reviews : reviews.slice(0, PREVIEW_COUNT);

  return (
    <View style={styles.section}>
      <Text style={styles.title}>Yorumlar</Text>

      {/* Summary card: average score on the left, call to action on the right */}
      <View style={styles.summary}>
        <View style={styles.score}>
          <Text style={styles.scoreValue}>{reviews.length ? avgRating.toFixed(1) : '–'}</Text>
          <Stars rating={Math.round(avgRating)} size={13} muted={Colors.neutral300} />
          <Text style={styles.scoreCount}>
            {reviews.length ? `${reviews.length} yorum` : 'Henüz yorum yok'}
          </Text>
        </View>
        <Button
          label="Yorum Yaz"
          variant="outline"
          onPress={() => setFormOpen(true)}
          style={styles.writeButton}
        />
      </View>

      {loading ? (
        <View style={styles.list}>
          {[1, 2].map((i) => (
            <View key={i} style={styles.review}>
              <SkeletonBlock width="30%" height={10} />
              <SkeletonBlock height={36} />
            </View>
          ))}
        </View>
      ) : reviews.length === 0 ? (
        <Text style={styles.empty}>İlk yorumu sen bırak.</Text>
      ) : (
        <View style={styles.list}>
          {visible.map((review) => (
            <View key={review.id} style={styles.review}>
              <View style={styles.reviewHeader}>
                <Text style={styles.reviewer}>{review.name ?? 'Anonim'}</Text>
                <Text style={styles.date}>{formatDate(review.created_at)}</Text>
              </View>
              <Stars rating={review.rating} size={12} />
              <Text style={styles.comment}>{review.comment}</Text>
              {review.admin_reply ? (
                <View style={styles.reply}>
                  <Text style={styles.replyLabel}>Mağaza Yanıtı</Text>
                  <Text style={styles.replyText}>{review.admin_reply}</Text>
                </View>
              ) : null}
            </View>
          ))}
          {reviews.length > PREVIEW_COUNT ? (
            <Pressable onPress={() => setShowAll((s) => !s)} style={styles.more}>
              <Text style={styles.moreText}>
                {showAll ? 'Daha Az Göster' : `Tüm Yorumlar (${reviews.length})`}
              </Text>
            </Pressable>
          ) : null}
        </View>
      )}

      <ReviewFormSheet
        productId={productId}
        visible={formOpen}
        onClose={() => setFormOpen(false)}
        onSubmitted={(review) => setReviews((prev) => [review, ...prev])}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginTop: Spacing.xl,
    marginHorizontal: 20,
  },
  title: {
    fontFamily: Fonts.medium,
    fontSize: 12,
    letterSpacing: tracking(12, 0.25),
    textTransform: 'uppercase',
    color: Colors.ink,
    marginBottom: Spacing.md,
  },
  stars: {
    flexDirection: 'row',
    gap: 2,
  },
  summary: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.md,
    backgroundColor: Colors.neutral50,
    padding: 20,
  },
  score: {
    gap: 4,
  },
  scoreValue: {
    fontFamily: Fonts.serif,
    fontSize: 34,
    lineHeight: 40,
    color: Colors.ink,
  },
  scoreCount: {
    fontFamily: Fonts.light,
    fontSize: 12,
    color: Colors.neutral500,
  },
  writeButton: {
    height: 44,
    paddingHorizontal: 18,
  },
  empty: {
    fontFamily: Fonts.light,
    fontSize: 14,
    color: Colors.neutral500,
    marginTop: Spacing.md,
  },
  list: {
    marginTop: Spacing.sm,
  },
  review: {
    paddingVertical: 18,
    gap: 8,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral100,
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  reviewer: {
    fontFamily: Fonts.medium,
    fontSize: 13,
    color: Colors.neutral800,
  },
  date: {
    fontFamily: Fonts.regular,
    fontSize: 11,
    color: Colors.neutral400,
  },
  comment: {
    fontFamily: Fonts.light,
    fontSize: 14,
    lineHeight: 21,
    color: Colors.neutral600,
  },
  reply: {
    borderLeftWidth: 2,
    borderLeftColor: Colors.neutral200,
    paddingLeft: 12,
    gap: 4,
    marginTop: 4,
  },
  replyLabel: {
    fontFamily: Fonts.regular,
    fontSize: 10,
    letterSpacing: tracking(10, 0.2),
    textTransform: 'uppercase',
    color: Colors.neutral500,
  },
  replyText: {
    fontFamily: Fonts.light,
    fontSize: 13,
    color: Colors.neutral600,
  },
  more: {
    alignItems: 'center',
    paddingVertical: 16,
  },
  moreText: {
    fontFamily: Fonts.medium,
    fontSize: 11,
    letterSpacing: tracking(11, 0.2),
    textTransform: 'uppercase',
    color: Colors.black,
    textDecorationLine: 'underline',
  },
});
