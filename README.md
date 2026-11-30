<div align="center">

<img src="screenshots/banner.png" alt="EL'S mobile app" width="100%" />

# EL'S — Mobile App

**Designed and developed by [Elif Kaynar (@codedbyelif)](https://github.com/codedbyelif)**

[![Expo](https://img.shields.io/badge/Expo-SDK%2058-000000?logo=expo&logoColor=white)](https://expo.dev)
[![React Native](https://img.shields.io/badge/React%20Native-0.88-000000?logo=react&logoColor=white)](https://reactnative.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-000000?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Supabase](https://img.shields.io/badge/Supabase-backend-000000?logo=supabase&logoColor=white)](https://supabase.com)
[![License](https://img.shields.io/badge/License-All%20rights%20reserved-000000)](LICENSE)
[![GitHub](https://img.shields.io/badge/GitHub-codedbyelif-000000?logo=github&logoColor=white)](https://github.com/codedbyelif)

The native iOS & Android app of **[EL'S](https://github.com/codedbyelif/els-ecommerce-git)**, a luxury fashion & lifestyle store.
Same catalog, same accounts, same black-and-white editorial look — rebuilt for the phone.

[English](#english) | [Türkçe](#türkçe)

</div>

---

## Screenshots

### Launch & Home · Açılış & Ana Sayfa

<table>
  <tr>
    <td align="center"><img src="screenshots/splash.png" width="200" /><br /><sub>Splash</sub></td>
    <td align="center"><img src="screenshots/home.png" width="200" /><br /><sub>Video hero</sub></td>
    <td align="center"><img src="screenshots/home-categories.png" width="200" /><br /><sub>Category shortcuts</sub></td>
    <td align="center"><img src="screenshots/home-featured.png" width="200" /><br /><sub>Featured carousel</sub></td>
  </tr>
</table>

### Navigation & Discovery · Menü & Keşfet

<table>
  <tr>
    <td align="center"><img src="screenshots/menu.png" width="200" /><br /><sub>Full-screen menu</sub></td>
    <td align="center"><img src="screenshots/menu-women.png" width="200" /><br /><sub>Subcategories</sub></td>
    <td align="center"><img src="screenshots/explore.png" width="200" /><br /><sub>Explore</sub></td>
    <td align="center"><img src="screenshots/search.png" width="200" /><br /><sub>Live search</sub></td>
  </tr>
</table>

### Shopping · Alışveriş

<table>
  <tr>
    <td align="center"><img src="screenshots/category.png" width="200" /><br /><sub>Category & filters</sub></td>
    <td align="center"><img src="screenshots/product.png" width="200" /><br /><sub>Product page</sub></td>
    <td align="center"><img src="screenshots/add-to-cart.png" width="200" /><br /><sub>Added to cart</sub></td>
    <td align="center"><img src="screenshots/cart.png" width="200" /><br /><sub>My cart</sub></td>
  </tr>
</table>

### Reviews & Account · Yorumlar & Hesap

<table>
  <tr>
    <td align="center"><img src="screenshots/reviews.png" width="200" /><br /><sub>Reviews</sub></td>
    <td align="center"><img src="screenshots/write-review.png" width="200" /><br /><sub>Write a review</sub></td>
    <td align="center"><img src="screenshots/login.png" width="200" /><br /><sub>Sign in</sub></td>
    <td align="center"><img src="screenshots/account.png" width="200" /><br /><sub>Account</sub></td>
  </tr>
</table>

<sub>Review texts in the screenshots are sample content.</sub>

---

## English

### Features

- **Home** — autoplaying video hero, marquee ticker, round category shortcuts, swipeable “This Season” carousel and an editorial closing section
- **Full-screen menu** — categories drop in one by one; Women / Men expand into their subcategories
- **Explore** — every category in one place, plus live product search
- **Category pages** — product grid with subcategory chips, sorting (price, newest) and pull-to-refresh
- **Product page** — swipeable gallery, size & stock per size, quantity, size guide, product details
- **Reviews** — rating summary, store replies, and a bottom-sheet form to write a review
- **Cart** — saved on the device, quantity controls, swipe left to delete, running total
- **Favorites & account** — Supabase Auth sign-in / sign-up, favorites synced with the web store
- **Polish** — skeleton loaders, haptic feedback, Turkish-aware uppercase, branded splash screen

### Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | Expo SDK 58, React Native 0.88, React 19 |
| **Language** | TypeScript (strict) |
| **Navigation** | Expo Router — native tabs, stack, modals |
| **Backend** | Supabase (PostgreSQL, Auth, Storage) — shared with the web store |
| **Animation** | React Native Reanimated, Gesture Handler |
| **Media** | expo-video, expo-image |
| **Fonts** | Playfair Display, Poppins, Inter |

### Getting Started

```bash
npm install
cp .env.example .env   # add your Supabase URL and anon / publishable key
npx expo start         # press i for iOS simulator, a for Android emulator
```

Native build on a simulator or device:

```bash
npx expo run:ios
npx expo run:android
```

Store builds with EAS:

```bash
npx eas-cli@latest build --platform all
```

### Project Structure

```
src/
├── app/                  # Expo Router screens
│   ├── _layout.tsx       # Root stack, fonts, providers, splash
│   ├── (tabs)/           # Home, Explore, Favorites, Cart, Account
│   ├── category/[key]    # Category listing
│   ├── product/[id]      # Product detail
│   ├── auth.tsx          # Sign in / sign up
│   └── terms.tsx         # Terms of use
├── components/           # ProductCard, HeroSlider, SideMenu, ReviewsSection, ...
├── context/              # Auth, Cart, Favorites, Menu
├── lib/                  # Supabase client, categories & queries, formatting
└── constants/theme.ts    # Colors, fonts, spacing
```

---

## Türkçe

### Özellikler

- **Ana sayfa** — otomatik oynayan video, kayan yazı, yuvarlak kategori kısayolları, kaydırmalı “Bu Sezonun Parçaları” ve daktilo efektli kapanış
- **Tam ekran menü** — kategoriler tek tek düşerek gelir; Kadın / Erkek alt kategorilere açılır
- **Keşfet** — tüm kategoriler ve canlı ürün arama
- **Kategori sayfaları** — alt kategori filtreleri, sıralama (fiyat, yeni gelenler), aşağı çekip yenileme
- **Ürün sayfası** — kaydırmalı galeri, beden ve beden bazlı stok, adet, beden rehberi, ürün detayları
- **Yorumlar** — puan özeti, mağaza yanıtları ve alttan açılan yorum yazma formu
- **Sepet** — cihazda saklanır, adet kontrolü, sola kaydırarak silme, toplam tutar
- **Favoriler & hesap** — Supabase Auth ile giriş / kayıt, favoriler web sitesiyle ortak
- **Detaylar** — iskelet yükleme ekranları, titreşim geri bildirimi, Türkçe büyük harf desteği, markalı açılış ekranı

### Kurulum

```bash
npm install
cp .env.example .env   # Supabase URL ve anon / publishable key'i ekleyin
npx expo start         # iOS simülatörü için i, Android emülatörü için a
```

Simülatörde veya cihazda native derleme:

```bash
npx expo run:ios
npx expo run:android
```

Uygulama, web sitesiyle aynı Supabase projesini kullanır; ürünler, hesaplar, favoriler ve yorumlar ortaktır.
Veritabanı şeması web reposunda: [els-ecommerce-git](https://github.com/codedbyelif/els-ecommerce-git).

---

## Author

**Elif Kaynar**
GitHub: [@codedbyelif](https://github.com/codedbyelif)

Related repository: [els-ecommerce-git](https://github.com/codedbyelif/els-ecommerce-git) — EL'S web storefront and admin panel (Next.js)

---

## License

Copyright (c) 2026 codedbyelif — All rights reserved.
This project may not be used, copied, modified or distributed without prior written permission. See [LICENSE](LICENSE) for details.

Telif Hakkı (c) 2026 codedbyelif — Tüm hakları saklıdır. Ayrıntılar için [LICENSE](LICENSE) dosyasına bakın.
