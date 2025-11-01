import * as React from 'react';
import { View, Text } from 'react-native';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatWaterAmount } from '@/lib/utils/calculations';
import { cn } from '@/lib/utils';

export interface StatsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: string;
  trend?: 'up' | 'down' | 'neutral';
  className?: string;
}

export function StatsCard({
  title,
  value,
  subtitle,
  icon,
  trend,
  className,
}: StatsCardProps) {
  const trendColors = {
    up: 'text-green-600 dark:text-green-400',
    down: 'text-red-600 dark:text-red-400',
    neutral: 'text-gray-600 dark:text-gray-400',
  };

  return (
    <Card className={cn('', className)}>
      <CardContent className="p-4">
        <View className="flex-row items-start justify-between">
          <View className="flex-1">
            <Text className="mb-1 text-xs font-medium text-gray-600 dark:text-gray-400">
              {title}
            </Text>
            <Text className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {typeof value === 'number' ? formatWaterAmount(value) : value}
            </Text>
            {subtitle && (
              <Text
                className={cn(
                  'mt-1 text-xs',
                  trend ? trendColors[trend] : 'text-gray-500 dark:text-gray-500'
                )}
              >
                {subtitle}
              </Text>
            )}
          </View>
          {icon && (
            <View className="ml-2">
              <Text className="text-2xl">{icon}</Text>
            </View>
          )}
        </View>
      </CardContent>
    </Card>
  );
}

