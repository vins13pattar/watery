import * as React from 'react';
import { View, Text } from 'react-native';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ACHIEVEMENTS } from '@/constants/achievements';
import type { AchievementType } from '@/lib/db/types';
import { formatDate } from '@/lib/utils/dateUtils';
import { cn } from '@/lib/utils';

export interface AchievementCardProps {
  achievementType: AchievementType;
  unlockedAt: number;
  className?: string;
}

export function AchievementCard({
  achievementType,
  unlockedAt,
  className,
}: AchievementCardProps) {
  const achievement = ACHIEVEMENTS[achievementType];

  if (!achievement) return null;

  return (
    <Card className={cn('border-0 bg-white shadow-md dark:bg-gray-900', className)}>
      <CardContent className="p-5">
        <View className="flex-row items-center">
          <View className="mr-4">
            <View className="h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-yellow-100 to-orange-100 dark:from-yellow-900/40 dark:to-orange-900/40">
              <Text className="text-4xl">{achievement.icon}</Text>
            </View>
          </View>
          <View className="flex-1">
            <View className="mb-2 flex-row items-center flex-wrap">
              <Text className="mr-2 text-lg font-bold text-gray-900 dark:text-gray-100">
                {achievement.name}
              </Text>
              <Badge variant="success">Unlocked</Badge>
            </View>
            <Text className="mb-3 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
              {achievement.description}
            </Text>
            <View className="rounded-lg bg-gray-50 dark:bg-gray-800 px-3 py-2">
              <Text className="text-xs font-medium text-gray-600 dark:text-gray-400">
                🏆 Unlocked on {formatDate(unlockedAt, 'MMM dd, yyyy')}
              </Text>
            </View>
          </View>
        </View>
      </CardContent>
    </Card>
  );
}

