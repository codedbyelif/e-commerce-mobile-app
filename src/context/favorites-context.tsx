import * as Haptics from 'expo-haptics';
import { createContext, ReactNode, useContext, useEffect, useState } from 'react';

import { useAuth } from '@/context/auth-context';
import { supabase } from '@/lib/supabase';

interface FavoritesContextType {
  favorites: string[];
  isFavorite: (productId: string) => boolean;
  toggleFavorite: (productId: string) => Promise<void>;
  loading: boolean;
}

const FavoritesContext = createContext<FavoritesContextType | null>(null);

// Stable reference so consumers' effects don't re-run on every render while signed out.
const NO_FAVORITES: string[] = [];

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const { user, loading: authLoading, requireAuth } = useAuth();
  const userId = user?.id;
  // Tagged with the owner so a previous user's list is never shown after switching accounts.
  const [store, setStore] = useState<{ userId: string; ids: string[] } | null>(null);

  useEffect(() => {
    if (!userId) return;
    let cancelled = false;
    supabase
      .from('favorites')
      .select('product_id')
      .eq('user_id', userId)
      .then(({ data, error }) => {
        if (cancelled) return;
        setStore({ userId, ids: !error && data ? data.map((f) => f.product_id) : [] });
      });
    return () => {
      cancelled = true;
    };
  }, [userId]);

  const isCurrent = !!userId && store?.userId === userId;
  const favorites = isCurrent ? store.ids : NO_FAVORITES;
  const loading = authLoading || (!!userId && !isCurrent);

  const updateIds = (update: (ids: string[]) => string[]) =>
    setStore((prev) => (prev ? { ...prev, ids: update(prev.ids) } : prev));

  const toggleFavorite = async (productId: string) => {
    // requireAuth must run first: it opens the login sheet when signed out.
    if (!requireAuth('Favorilere eklemek için giriş yapmanız gerekiyor.') || !user) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    if (favorites.includes(productId)) {
      const { error } = await supabase
        .from('favorites')
        .delete()
        .eq('user_id', user.id)
        .eq('product_id', productId);
      if (!error) updateIds((ids) => ids.filter((id) => id !== productId));
    } else {
      const { error } = await supabase.from('favorites').insert({ user_id: user.id, product_id: productId });
      if (!error) updateIds((ids) => [...ids, productId]);
    }
  };

  const isFavorite = (productId: string) => favorites.includes(productId);

  return (
    <FavoritesContext.Provider value={{ favorites, isFavorite, toggleFavorite, loading }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error('useFavorites must be used within FavoritesProvider');
  return ctx;
}
