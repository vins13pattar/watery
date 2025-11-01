import * as React from 'react';
import { View, Text } from 'react-native';
import { Progress } from '@/components/ui/progress';
import {
  calculateLevel,
  getXPForNextLevel,
  getXPProgress,
  calculateXP,
} from '@/lib/utils/calculations';

export interface XPBarProps {
  totalXP: number;
  className?: string;
}

export function XPBar({ totalXP, className }: XPBarProps) {
  const level = calculateLevel(totalXP);
  const xpForCurrentLevel = getXPForNextLevel(level - 1);
  const xpForNextLevel = getXPForNextLevel(level);
  const xpInCurrentLevel = totalXP - xpForCurrentLevel;
  const xpNeeded = xpForNextLevel - xpForCurrentLevel;
  const progress = getXPProgress(totalXP, level);

  return (
    <View className={className}>
      <View className="mb-2 flex-row items-center justify-between">
        <Text className="text-sm font-semibold text-gray-700 dark:text-gray-300">
          Level {level}
        </Text>
        <Text className="text-xs text-gray-500 dark:text-gray-400">
          {xpInCurrentLevel} / {xpNeeded} XP
        </Text>
      </View>
      <Progress value={progress} className="h-2" />
      <Text className="mt-1 text-xs text-gray-500 dark:text-gray-400">
        {xpNeeded - xpInCurrentLevel} XP to Level {level + 1}
      </Text>
    </View>
  );
}

