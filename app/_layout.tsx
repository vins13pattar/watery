import * as React from 'react';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import '../global.css';
import 'react-native-reanimated';
import { database } from '@/lib/db/database';
import { registerBackgroundFetch } from '@/lib/tasks/taskManager';
import { useOnboarding } from '@/lib/hooks/useOnboarding';
import { ErrorBoundary } from '@/lib/utils/errorBoundary';

import { useColorScheme } from '@/hooks/use-color-scheme';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const segments = useSegments();
  const router = useRouter();
  const { needsOnboarding, loading: onboardingLoading } = useOnboarding();

  React.useEffect(() => {
    // Initialize database and background tasks
    const init = async () => {
      try {
        // Database is already initialized when imported
        await registerBackgroundFetch();
        // Import notification service to initialize notification handler
        await import('@/lib/services/notificationService');
      } catch (error) {
        console.error('Error initializing app:', error);
      }
    };
    init();
  }, []);

  React.useEffect(() => {
    if (onboardingLoading) return;

    const inOnboardingGroup = segments[0] === 'onboarding';
    
    if (needsOnboarding && !inOnboardingGroup) {
      router.replace('/onboarding');
    } else if (!needsOnboarding && inOnboardingGroup) {
      router.replace('/(tabs)');
    }
  }, [needsOnboarding, onboardingLoading, segments]);

  return (
    <ErrorBoundary>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <Stack>
          <Stack.Screen name="onboarding" options={{ headerShown: false }} />
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="settings" options={{ presentation: 'modal', title: 'Settings' }} />
        </Stack>
        <StatusBar style="auto" />
      </ThemeProvider>
    </ErrorBoundary>
  );
}
