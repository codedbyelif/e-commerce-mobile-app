// Mirrors the web storefront's black & white palette (Tailwind neutral scale).
export const Colors = {
  black: '#000000',
  white: '#ffffff',
  ink: '#171717',
  neutral50: '#fafafa',
  neutral100: '#f5f5f5',
  neutral200: '#e5e5e5',
  neutral300: '#d4d4d4',
  neutral400: '#a3a3a3',
  neutral500: '#737373',
  neutral600: '#525252',
  neutral700: '#404040',
  neutral800: '#262626',
  red: '#ef4444',
  redSoft: '#fef2f2',
} as const;

// Custom fonts on Android ignore fontWeight, so each weight is its own family.
export const Fonts = {
  serif: 'PlayfairDisplay_400Regular',
  serifMedium: 'PlayfairDisplay_500Medium',
  serifItalic: 'PlayfairDisplay_400Regular_Italic',
  light: 'Poppins_300Light',
  regular: 'Poppins_400Regular',
  medium: 'Poppins_500Medium',
  semibold: 'Poppins_600SemiBold',
  /** Splash wordmark */
  logo: 'Inter_700Bold',
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

/** Tailwind's `tracking-[0.35em]` equivalent: em × font size. */
export const tracking = (fontSize: number, em: number) => fontSize * em;
