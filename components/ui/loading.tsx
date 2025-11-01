import * as React from 'react';
import { View, ActivityIndicator, Text } from 'react-native';
import { cn } from '@/lib/utils';

export interface LoadingProps {
  message?: string;
  size?: 'small' | 'large';
  className?: string;
}

export function Loading({ message, size = 'large', className }: LoadingProps) {
  return (
    <View
      className={cn(
        'flex-1 items-center justify-center py-8',
        className
      )}
    >
      <ActivityIndicator size={size} color="#0090E6" />
      {message && (
        <Text className="mt-4 text-gray-600 dark:text-gray-400">
          {message}
        </Text>
      )}
    </View>
  );
}

