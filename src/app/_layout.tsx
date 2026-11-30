import { Inter_700Bold } from '@expo-google-fonts/inter';
import {
  PlayfairDisplay_400Regular,
  PlayfairDisplay_400Regular_Italic,
  PlayfairDisplay_500Medium,
} from '@expo-google-fonts/playfair-display';
import {
  Poppins_300Light,
  Poppins_400Regular,
  Poppins_500Medium,
  Poppins_600SemiBold,
} from '@expo-google-fonts/poppins';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { SplashOverlay } from '@/components/splash-overlay';
import { Colors, Fonts } from '@/constants/theme';
import { AuthProvider } from '@/context/auth-context';
import { CartProvider } from '@/context/cart-context';
import { FavoritesProvider } from '@/context/favorites-context';
import { MenuProvider } from '@/context/menu-context';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    PlayfairDisplay_400Regular,
    PlayfairDisplay_400Regular_Italic,
    PlayfairDisplay_500Medium,
    Poppins_300Light,
    Poppins_400Regular,
    Poppins_500Medium,
    Poppins_600SemiBold,
    Inter_700Bold,
  });

  useEffect(() => {
    if (loaded || error) SplashScreen.hideAsync();
  }, [loaded, error]);

  if (!loaded && !error) return null;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AuthProvider>
        <CartProvider>
          <FavoritesProvider>
            <MenuProvider>
              <StatusBar style="dark" />
              <Stack
                screenOptions={{
                  headerTintColor: Colors.black,
                  headerShadowVisible: false,
                  headerBackButtonDisplayMode: 'minimal',
                  headerTitleStyle: { fontFamily: Fonts.serif, fontSize: 18 },
                  contentStyle: { backgroundColor: Colors.white },
                }}>
                <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                <Stack.Screen name="category/[key]" options={{ title: '' }} />
                <Stack.Screen name="product/[id]" options={{ title: '' }} />
                <Stack.Screen name="terms" options={{ title: 'Kullanım Koşulları' }} />
                <Stack.Screen name="auth" options={{ presentation: 'modal', headerShown: false }} />
              </Stack>
            </MenuProvider>
          </FavoritesProvider>
        </CartProvider>
      </AuthProvider>
      <SplashOverlay />
    </GestureHandlerRootView>
  );
}
