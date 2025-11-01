import * as React from 'react';
import { View, Text } from 'react-native';
import { Button } from './button';
import { Card, CardContent } from './card';
import { cn } from '@/lib/utils';

export interface ErrorProps {
  title?: string;
  message: string;
  onRetry?: () => void;
  className?: string;
}

export function Error({ title = 'Something went wrong', message, onRetry, className }: ErrorProps) {
  return (
    <Card className={cn('', className)}>
      <CardContent className="p-6">
        <View className="items-center">
          <Text className="mb-2 text-4xl">😕</Text>
          <Text className="mb-2 text-lg font-semibold text-gray-900 dark:text-gray-100">
            {title}
          </Text>
          <Text className="mb-4 text-center text-sm text-gray-600 dark:text-gray-400">
            {message}
          </Text>
          {onRetry && (
            <Button onPress={onRetry} variant="outline">
              Try Again
            </Button>
          )}
        </View>
      </CardContent>
    </Card>
  );
}

