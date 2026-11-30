import type { ImageSource } from 'expo-image';

import { supabase } from '@/lib/supabase';
import type { Product } from '@/lib/types';

// Same definitions as the web app's src/lib/categories.ts so both query identical rows.
export interface SubCategory {
  slug: string;
  name: string;
  dbCategory: string;
}

export interface MainCategory {
  key: string;
  name: string;
  image: ImageSource;
  /** Model shots are cropped from the top; product shots are shown whole. */
  imageFit: 'cover' | 'contain';
  /** Matches the photo's own backdrop so a "contain" shot blends into its frame. */
  imageBackground?: string;
  subcategories: SubCategory[];
}

const KADIN: SubCategory[] = [
  { slug: 'elbise', name: 'Elbise', dbCategory: 'Kadın Elbise' },
  { slug: 'bluz', name: 'Bluz & Gömlek', dbCategory: 'Kadın Bluz & Gömlek' },
  { slug: 'ceket', name: 'Ceket', dbCategory: 'Kadın Ceket' },
  { slug: 'etek', name: 'Etek', dbCategory: 'Kadın Etek' },
  { slug: 'pantolon', name: 'Pantolon', dbCategory: 'Kadın Pantolon' },
  { slug: 'yeni', name: 'Yeni Gelenler', dbCategory: 'Kadın' },
  { slug: 'cok-satan', name: 'Çok Satanlar', dbCategory: 'Kadın' },
  { slug: 'koleksiyon', name: 'Koleksiyon', dbCategory: 'Kadın' },
];

const ERKEK: SubCategory[] = [
  { slug: 'takim', name: 'Takım Elbise', dbCategory: 'Erkek Takım Elbise' },
  { slug: 'gomlek', name: 'Gömlek', dbCategory: 'Erkek Gömlek' },
  { slug: 'pantolon', name: 'Pantolon', dbCategory: 'Erkek Pantolon' },
  { slug: 'ceket', name: 'Ceket', dbCategory: 'Erkek Ceket' },
  { slug: 'yeni', name: 'Yeni Gelenler', dbCategory: 'Erkek' },
  { slug: 'cok-satan', name: 'Çok Satanlar', dbCategory: 'Erkek' },
  { slug: 'koleksiyon', name: 'Koleksiyon', dbCategory: 'Erkek' },
];

export const MAIN_CATEGORIES: MainCategory[] = [
  {
    key: 'kadin',
    name: 'Kadın',
    image: require('@/assets/images/home/kadin-product-1.jpg'),
    imageFit: 'cover',
    subcategories: KADIN,
  },
  {
    key: 'erkek',
    name: 'Erkek',
    image: require('@/assets/images/home/erkek-takim-3.jpg'),
    imageFit: 'cover',
    subcategories: ERKEK,
  },
  {
    key: 'parfum',
    name: 'Parfüm',
    image: require('@/assets/images/home/parfum-2.jpg'),
    imageFit: 'contain',
    subcategories: [],
  },
  {
    key: 'ayakkabi',
    name: 'Ayakkabı',
    image: require('@/assets/images/home/ayakkabi-1.jpg'),
    imageFit: 'contain',
    imageBackground: '#f8f7f5',
    subcategories: [],
  },
  {
    key: 'aksesuar',
    name: 'Aksesuar',
    image: require('@/assets/images/home/aksesuar-3.jpg'),
    imageFit: 'contain',
    subcategories: [],
  },
  {
    key: 'canta',
    name: 'Çanta',
    image: require('@/assets/images/home/canta-5.jpg'),
    imageFit: 'contain',
    subcategories: [],
  },
  {
    key: 'makyaj',
    name: 'Makyaj',
    image: require('@/assets/images/home/makyaj-1.jpg'),
    imageFit: 'contain',
    subcategories: [],
  },
];

export function getMainCategory(key: string) {
  return MAIN_CATEGORIES.find((c) => c.key === key);
}

/** Same filtering rules as the web's ProductListing component. */
export async function fetchCategoryProducts(main: MainCategory, subSlug?: string) {
  let query = supabase.from('products').select('*');
  const sub = subSlug ? main.subcategories.find((s) => s.slug === subSlug) : undefined;

  if (!sub || sub.slug === 'koleksiyon') {
    query = query.ilike('category', `${main.name}%`);
  } else if (sub.slug === 'yeni') {
    query = query.ilike('category', `${main.name}%`).eq('tag', 'Yeni');
  } else if (sub.slug === 'cok-satan') {
    query = query.ilike('category', `${main.name}%`).eq('tag', 'Çok Satan');
  } else {
    query = query.eq('category', sub.dbCategory);
  }

  const { data, error } = await query;
  if (error) throw error;
  return (data ?? []) as Product[];
}

export async function searchProducts(q: string) {
  // Commas and parentheses would break the PostgREST `or` filter syntax.
  const term = q.replace(/[,()]/g, ' ').trim();
  if (!term) return [];
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .or(`name.ilike.%${term}%,category.ilike.%${term}%`);
  if (error) throw error;
  return (data ?? []) as Product[];
}

export type SortKey = 'recommended' | 'price-low' | 'price-high' | 'newest';

export const SORT_OPTIONS: { key: SortKey; label: string }[] = [
  { key: 'recommended', label: 'Önerilen' },
  { key: 'price-low', label: 'Fiyat: Düşükten Yükseğe' },
  { key: 'price-high', label: 'Fiyat: Yüksekten Düşüğe' },
  { key: 'newest', label: 'Yeni Gelenler' },
];

export function sortProducts(products: Product[], sortBy: SortKey) {
  const sorted = [...products];
  if (sortBy === 'price-low') sorted.sort((a, b) => Number(a.price) - Number(b.price));
  if (sortBy === 'price-high') sorted.sort((a, b) => Number(b.price) - Number(a.price));
  if (sortBy === 'newest') {
    sorted.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  }
  return sorted;
}
