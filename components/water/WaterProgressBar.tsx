import * as React from 'react';
import { View, Text } from 'react-native';
import { Progress } from '@/components/ui/progress';
import { formatWaterAmount } from '@/lib/utils/calculations';
import { cn } from '@/lib/utils';

export interface WaterProgressBarProps {
  current: number;
  goal: number;
  className?: string;
}

export function WaterProgressBar({ current, goal, className }: WaterProgressBarProps) {
  const percentage = Math.min(100, Math.round((current / goal) * 100));

  return (
    <View className={cn('w-full', className)}>
      <View className="mb-2 flex-row items-center justify-between">
        <Text className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          {formatWaterAmount(current)}
        </Text>
        <Text className="text-sm text-gray-600 dark:text-gray-400">
          of {formatWaterAmount(goal)}
        </Text>
      </View>
      <Progress value={percentage} className="h-3" />
      <View className="mt-2 flex-row items-center justify-between">
        <Text className="text-xs text-gray-500 dark:text-gray-500">
          {percentage}% of daily goal
        </Text>
        {current >= goal && (
          <Text className="text-xs font-semibold text-green-600 dark:text-green-400">
            Goal achieved! 🎉
          </Text>
        )}
      </View>
    </View>
  );
}

