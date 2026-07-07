import { initDatabase } from '@/lib/db/database';
import { useOnboarding } from '@/lib/hooks/useOnboarding';
import { registerBackgroundFetch } from '@/lib/tasks/taskManager';
import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as React from 'react';
import 'react-native-gesture-handler';
import 'react-native-reanimated';
import '../global.css';
import '@/lib/utils/nativewind-interop';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const segments = useSegments();
  const router = useRouter();
  const { needsOnboarding, loading: onboardingLoading } = useOnboarding();

  React.useEffect(() => {
    // Initialize database and background tasks
    const init = async () => {
      try {
        // Initialize SQLite database
        await initDatabase();
        await registerBackgroundFetch();
        // Import notification service to initialize notification handler
        await import('@/lib/services/notificationService');
        // Refresh the home-screen widget with the latest data (no-op off Android)
        const { syncWidgetData } = await import('@/lib/services/widgetService');
        syncWidgetData().catch(() => {});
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
  }, [needsOnboarding, onboardingLoading, segments, router]);

  return (
    <>
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="onboarding/index" />
        <Stack.Screen name="settings/index" options={{ presentation: 'modal', title: 'Settings' }} />
      </Stack>
      <StatusBar style="auto" />
    </>
  );
}
