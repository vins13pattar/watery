import * as React from 'react';
import { View, Text } from 'react-native';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ACHIEVEMENTS } from '@/constants/achievements';
import type { AchievementType } from '@/lib/db/models/Achievement';
import { formatDate } from '@/lib/utils/dateUtils';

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
    <Card className={className}>
      <CardContent className="p-4">
        <View className="flex-row items-center">
          <View className="mr-4">
            <Text className="text-4xl">{achievement.icon}</Text>
          </View>
          <View className="flex-1">
            <View className="mb-1 flex-row items-center">
              <Text className="mr-2 text-lg font-semibold text-gray-900 dark:text-gray-100">
                {achievement.name}
              </Text>
              <Badge variant="success">Unlocked</Badge>
            </View>
            <Text className="mb-2 text-sm text-gray-600 dark:text-gray-400">
              {achievement.description}
            </Text>
            <Text className="text-xs text-gray-500 dark:text-gray-500">
              Unlocked on {formatDate(unlockedAt, 'MMM dd, yyyy')}
            </Text>
          </View>
        </View>
      </CardContent>
    </Card>
  );
}

