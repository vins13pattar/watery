import * as React from 'react';
import { Text } from 'react-native';
import { Link, Stack } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '@/components/ui/button';

export default function NotFoundScreen() {
  return (
    <SafeAreaView className="flex-1 items-center justify-center bg-gray-50 px-4 dark:bg-gray-900">
      <Stack.Screen options={{ title: 'Oops! Not Found' }} />
      <Text className="mb-4 text-6xl">💧</Text>
      <Text className="mb-2 text-2xl font-bold text-gray-900 dark:text-white">
        Page Not Found
      </Text>
      <Text className="mb-6 text-center text-gray-700 dark:text-gray-300">
        The page you&apos;re looking for doesn&apos;t exist.
      </Text>
      <Link href="/(tabs)" asChild>
        <Button>Go Home</Button>
      </Link>
    </SafeAreaView>
  );
}

