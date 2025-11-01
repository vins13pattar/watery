import * as React from 'react';
import { ScrollView, View, Text, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { WaterIntakeCard } from '@/components/water/WaterIntakeCard';
import { StreakDisplay } from '@/components/gamification/StreakDisplay';
import { XPBar } from '@/components/gamification/XPBar';
import { CelebrationModal } from '@/components/gamification/CelebrationModal';
import { Card, CardContent } from '@/components/ui/card';
import { useUser } from '@/lib/hooks/useUser';
import { useWaterIntake } from '@/lib/hooks/useWaterIntake';
import { useStreaks } from '@/lib/hooks/useStreaks';
import { ACHIEVEMENTS } from '@/constants/achievements';
import type { AchievementType } from '@/lib/db/models/Achievement';

export default function HomeScreen() {
  const { user, loading: userLoading } = useUser();
  const { currentIntake, totalXP, loading: intakeLoading, addWater } = useWaterIntake(
    user?.id || '',
    new Date()
  );
  const { currentStreak, longestStreak, loading: streaksLoading } = useStreaks(
    user?.id || ''
  );
  const [celebrationOpen, setCelebrationOpen] = React.useState(false);
  const [achievementType, setAchievementType] = React.useState<AchievementType | null>(null);

  const handleAddWater = async (amountMl: number, glassSizeId?: string) => {
    const unlockedAchievement = await addWater(amountMl, glassSizeId);
    if (unlockedAchievement) {
      setAchievementType(unlockedAchievement);
      setCelebrationOpen(true);
    }
  };

  if (userLoading || intakeLoading || streaksLoading || !user) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-gray-50 dark:bg-gray-900">
        <ActivityIndicator size="large" color="#0090E6" />
        <Text className="mt-4 text-gray-600 dark:text-gray-400">Loading...</Text>
      </SafeAreaView>
    );
  }

  const achievement = achievementType ? ACHIEVEMENTS[achievementType] : null;

  return (
    <SafeAreaView className="flex-1 bg-gray-50 dark:bg-gray-900">
      <ScrollView 
        className="flex-1 px-4 pt-6 tablet:px-8 desktop:px-12"
        contentContainerStyle={{ maxWidth: 1200, alignSelf: 'center', width: '100%' }}
        showsVerticalScrollIndicator={false}
      >
        <View className="mb-6 tablet:mb-8">
          <Text className="mb-2 text-3xl tablet:text-4xl desktop:text-5xl font-bold text-gray-900 dark:text-gray-100">
            Stay Hydrated
          </Text>
          <Text className="text-base tablet:text-lg text-gray-600 dark:text-gray-400">
            Track your daily water intake
          </Text>
        </View>

        <WaterIntakeCard
          currentIntake={currentIntake}
          dailyGoal={user.dailyGoalMl}
          onAddWater={handleAddWater}
        />

        <View className="mb-6 flex-row flex-wrap gap-4 tablet:gap-6">
          <Card className="flex-1 min-w-[160px] tablet:min-w-[200px]">
            <CardContent className="p-4 tablet:p-6">
              <StreakDisplay
                currentStreak={currentStreak}
                longestStreak={longestStreak}
              />
            </CardContent>
          </Card>
          <Card className="flex-1 min-w-[160px] tablet:min-w-[200px]">
            <CardContent className="p-4 tablet:p-6">
              <XPBar totalXP={totalXP} />
            </CardContent>
          </Card>
        </View>
      </ScrollView>

      {achievement && (
        <CelebrationModal
          open={celebrationOpen}
          onOpenChange={setCelebrationOpen}
          title={achievement.name}
          message={achievement.description}
          icon={achievement.icon}
        />
      )}
    </SafeAreaView>
  );
}
