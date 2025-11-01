import * as React from 'react';
import { ScrollView, View, Text, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AchievementCard } from '@/components/gamification/AchievementCard';
import { useUser } from '@/lib/hooks/useUser';
import { useAchievements } from '@/lib/hooks/useAchievements';
import { ACHIEVEMENTS } from '@/constants/achievements';

export default function AchievementsScreen() {
  const { user, loading: userLoading } = useUser();
  const { achievements, loading: achievementsLoading } = useAchievements(user?.id || '');

  if (userLoading || achievementsLoading || !user) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-gray-50 dark:bg-gray-900">
        <ActivityIndicator size="large" color="#0090E6" />
        <Text className="mt-4 text-gray-600 dark:text-gray-400">Loading...</Text>
      </SafeAreaView>
    );
  }

  const unlockedTypes = new Set(achievements.map((a) => a.achievementType));
  const allAchievements = Object.values(ACHIEVEMENTS);

  return (
    <SafeAreaView className="flex-1 bg-gray-50 dark:bg-gray-900">
      <ScrollView 
        className="flex-1 px-4 pt-6 tablet:px-8 desktop:px-12"
        contentContainerStyle={{ maxWidth: 1000, alignSelf: 'center', width: '100%' }}
        showsVerticalScrollIndicator={false}
      >
        <View className="mb-6 tablet:mb-8">
          <Text className="mb-2 text-3xl tablet:text-4xl desktop:text-5xl font-bold text-gray-900 dark:text-gray-100">
            Achievements
          </Text>
          <Text className="text-base tablet:text-lg text-gray-600 dark:text-gray-400">
            {achievements.length} of {allAchievements.length} unlocked
          </Text>
        </View>

        {achievements.length > 0 && (
          <View className="mb-6">
            <Text className="mb-3 text-lg font-semibold text-gray-900 dark:text-gray-100">
              Unlocked
            </Text>
            {achievements
              .sort((a, b) => b.unlockedAt - a.unlockedAt)
              .map((achievement) => (
                <AchievementCard
                  key={achievement.id}
                  achievementType={achievement.achievementType}
                  unlockedAt={achievement.unlockedAt}
                  className="mb-3"
                />
              ))}
          </View>
        )}

        <View>
          <Text className="mb-3 text-lg font-semibold text-gray-900 dark:text-gray-100">
            All Achievements
          </Text>
          {allAchievements.map((achievement) => {
            const isUnlocked = unlockedTypes.has(achievement.type);
            const unlockedAchievement = achievements.find(
              (a) => a.achievementType === achievement.type
            );

            if (isUnlocked && unlockedAchievement) {
              return (
                <AchievementCard
                  key={achievement.type}
                  achievementType={achievement.type}
                  unlockedAt={unlockedAchievement.unlockedAt}
                  className="mb-3"
                />
              );
            }

            return (
              <Card key={achievement.type} className="mb-3 opacity-60">
                <CardContent className="p-4">
                  <View className="flex-row items-center">
                    <View className="mr-4">
                      <Text className="text-4xl opacity-50">{achievement.icon}</Text>
                    </View>
                    <View className="flex-1">
                      <Text className="mb-1 text-lg font-semibold text-gray-900 dark:text-gray-100">
                        {achievement.name}
                      </Text>
                      <Text className="mb-2 text-sm text-gray-600 dark:text-gray-400">
                        {achievement.description}
                      </Text>
                      <Text className="text-xs text-gray-500 dark:text-gray-500">
                        {achievement.unlockCondition}
                      </Text>
                    </View>
                  </View>
                </CardContent>
              </Card>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

