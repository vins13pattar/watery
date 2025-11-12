import { CelebrationModal } from '@/components/gamification/CelebrationModal';
import { Card, CardContent } from '@/components/ui/card';
import { WaterIntakeCard } from '@/components/water/WaterIntakeCard';
import { ACHIEVEMENTS } from '@/constants/achievements';
import type { AchievementType } from '@/lib/db/types';
import { useStreaks } from '@/lib/hooks/useStreaks';
import { useUser } from '@/lib/hooks/useUser';
import { useWaterIntake } from '@/lib/hooks/useWaterIntake';
import * as React from 'react';
import { ActivityIndicator, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Skeleton loader component for better perceived performance
const SkeletonCard = React.memo(() => (
  <View className="mb-8 overflow-hidden rounded-3xl bg-white/60 p-8 dark:bg-gray-900/60">
    <View className="mb-4 h-8 w-3/4 rounded-lg bg-gray-200 dark:bg-gray-700" />
    <View className="mb-2 h-6 w-1/2 rounded-lg bg-gray-200 dark:bg-gray-700" />
    <View className="h-6 w-2/3 rounded-lg bg-gray-200 dark:bg-gray-700" />
  </View>
));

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

  const handleAddWater = React.useCallback(async (amountMl: number, glassSizeId?: string) => {
    const unlockedAchievement = await addWater(amountMl, glassSizeId);
    if (unlockedAchievement) {
      setAchievementType(unlockedAchievement);
      setCelebrationOpen(true);
    }
  }, [addWater]);

  // Show skeleton loader while loading
  if (userLoading) {
    return (
      <SafeAreaView className="flex-1 bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50 dark:from-gray-950 dark:via-blue-950/30 dark:to-cyan-950/30">
        <ScrollView className="flex-1 px-5 pt-4" showsVerticalScrollIndicator={false}>
          <View className="mb-8">
            <View className="mb-4 h-12 w-48 rounded-lg bg-gray-200 dark:bg-gray-700" />
            <View className="mb-2 h-16 w-full rounded-lg bg-gray-200 dark:bg-gray-700" />
          </View>
          <SkeletonCard />
          <View className="flex-row gap-6">
            <SkeletonCard />
            <SkeletonCard />
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  if (!user) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50 dark:from-gray-950 dark:via-blue-950/30 dark:to-cyan-950/30">
        <View className="items-center space-y-4">
          <View className="rounded-full bg-white p-8 shadow-2xl dark:bg-gray-900/80">
            <ActivityIndicator size="large" color="#0EA5E9" />
          </View>
          <Text className="text-lg font-semibold text-gray-800 dark:text-gray-200">
            Loading your hydration journey...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  const achievement = achievementType ? ACHIEVEMENTS[achievementType] : null;
  const progress = Math.min((currentIntake / user.dailyGoalMl) * 100, 100);

  return (
    <SafeAreaView className="flex-1 bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50 dark:from-gray-950 dark:via-blue-950/20 dark:to-cyan-950/20">
      <ScrollView 
        className="flex-1 px-5 pt-4 tablet:px-10 desktop:px-16"
        contentContainerStyle={{ maxWidth: 1400, alignSelf: 'center', width: '100%', paddingBottom: 48 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Header with Dynamic Greeting */}
        <View className="mb-8 tablet:mb-12">
          <View className="mb-5 flex-row items-center justify-between">
            <View className="flex-row items-center">
              <View className="mr-3 h-2 w-20 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500" />
              <Text className="text-xs font-extrabold uppercase tracking-[0.15em] text-cyan-700 dark:text-cyan-300">
                {new Date().toLocaleDateString('en-US', { weekday: 'long' })}
              </Text>
            </View>
            {progress >= 100 && (
              <View className="rounded-full bg-green-100 px-4 py-2 dark:bg-green-900/50">
                <Text className="text-xs font-bold text-green-800 dark:text-green-200">
                  ✓ Goal Reached!
                </Text>
              </View>
            )}
          </View>
          
          <Text className="mb-3 text-6xl font-black leading-none tracking-tighter text-gray-900 tablet:text-7xl desktop:text-8xl dark:text-white">
            Stay
          </Text>
          <Text className="mb-5 bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 bg-clip-text text-6xl font-black leading-none tracking-tighter text-transparent tablet:text-7xl desktop:text-8xl dark:from-cyan-400 dark:via-blue-400 dark:to-indigo-400">
            Hydrated
          </Text>
          
          <Text className="max-w-2xl text-xl leading-relaxed text-gray-700 tablet:text-2xl dark:text-gray-300">
            Every drop counts towards a healthier you
          </Text>
        </View>

        {/* Main Water Intake Card - Enhanced */}
        <View className="mb-8">
          <WaterIntakeCard
            currentIntake={currentIntake}
            dailyGoal={user.dailyGoalMl}
            onAddWater={handleAddWater}
          />
        </View>

        {/* Stats Grid - Redesigned with Better Visual Hierarchy */}
        <View className="mb-8 gap-6 tablet:flex-row tablet:gap-8">
          {/* Streak Card - Prominent */}
          <Card className="flex-1 overflow-hidden border-0 bg-orange-500 shadow-2xl shadow-orange-500/30 dark:bg-orange-600 dark:shadow-orange-900/50">
            <CardContent className="relative p-8 tablet:p-10">
              <View className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-white/10" />
              <View className="absolute -bottom-12 -left-12 h-48 w-48 rounded-full bg-white/5" />
              
              <View className="relative">
                <Text className="mb-2 text-sm font-bold uppercase tracking-wider text-white">
                  Current Streak
                </Text>
                <View className="mb-4 flex-row items-end">
                  <Text className="text-6xl font-black text-white tablet:text-7xl">
                    {currentStreak}
                  </Text>
                  <Text className="mb-3 ml-2 text-2xl font-bold text-white">
                    days
                  </Text>
                </View>
                <View className="flex-row items-center rounded-xl bg-white/25 px-4 py-3">
                  <Text className="text-3xl mr-3">🏆</Text>
                  <View>
                    <Text className="text-xs font-semibold text-white">
                      Personal Best
                    </Text>
                    <Text className="text-lg font-black text-white">
                      {longestStreak} days
                    </Text>
                  </View>
                </View>
              </View>
            </CardContent>
          </Card>

          {/* XP Card - Complementary */}
          <Card className="flex-1 overflow-hidden border-0 bg-blue-600 shadow-2xl shadow-blue-500/30 dark:bg-blue-700 dark:shadow-blue-900/50">
            <CardContent className="relative p-8 tablet:p-10">
              <View className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-white/10" />
              <View className="absolute -bottom-12 -left-12 h-48 w-48 rounded-full bg-white/5" />
              
              <View className="relative">
                <Text className="mb-2 text-sm font-bold uppercase tracking-wider text-white">
                  Experience Points
                </Text>
                <View className="mb-4 flex-row items-end">
                  <Text className="text-6xl font-black text-white tablet:text-7xl">
                    {totalXP}
                  </Text>
                  <Text className="mb-3 ml-2 text-2xl font-bold text-white">
                    XP
                  </Text>
                </View>
                <View className="flex-row items-center rounded-xl bg-white/25 px-4 py-3">
                  <Text className="text-3xl mr-3">⭐</Text>
                  <View className="flex-1">
                    <Text className="mb-1 text-xs font-semibold text-white">
                      Level Progress
                    </Text>
                    <View className="h-2 overflow-hidden rounded-full bg-white/30">
                      <View 
                        className="h-full rounded-full bg-white"
                        style={{ width: `${(totalXP % 100)}%` }}
                      />
                    </View>
                  </View>
                </View>
              </View>
            </CardContent>
          </Card>
        </View>

        {/* Quick Insights - New Section */}
        <View className="rounded-3xl bg-white/60 p-6 backdrop-blur-lg dark:bg-gray-900/60">
          <Text className="mb-5 text-xl font-black text-gray-900 dark:text-white">
            💡 Today's Insight
          </Text>
          <Text className="text-base leading-relaxed text-gray-700 dark:text-gray-300">
            {progress >= 100
              ? "Outstanding! You've reached your daily goal. Your body thanks you for staying hydrated! 🎉"
              : progress >= 75
              ? "You're almost there! Just a bit more to reach your daily hydration goal. Keep it up! 💪"
              : progress >= 50
              ? "Great progress! You're halfway to your goal. Remember to drink water regularly throughout the day. 🌊"
              : "Start your hydration journey strong! Regular water intake boosts energy and focus. 🚀"}
          </Text>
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
