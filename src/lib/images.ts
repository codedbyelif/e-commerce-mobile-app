const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const siteUrl = process.env.EXPO_PUBLIC_SITE_URL;

/**
 * Products seeded by migrate-products.js store paths like "/kadin-1.jpg" that the
 * web app serves from public/. The app has no public/ folder, so those paths are
 * loaded from the deployed site when EXPO_PUBLIC_SITE_URL is set, otherwise from
 * the "product-images" bucket that upload-images.js filled with the same files.
 */
export function resolveImageUrl(url: string | null | undefined): string | undefined {
  if (!url) return undefined;
  if (/^https?:\/\//.test(url)) return url;
  const path = url.replace(/^\/+/, '');
  if (siteUrl) return `${siteUrl.replace(/\/+$/, '')}/${path}`;
  return `${supabaseUrl}/storage/v1/object/public/product-images/${path}`;
}
