import { AchievementCard } from '@/components/gamification/AchievementCard';
import { Card, CardContent } from '@/components/ui/card';
import { ACHIEVEMENTS } from '@/constants/achievements';
import { useAchievements } from '@/lib/hooks/useAchievements';
import { useUser } from '@/lib/hooks/useUser';
import { LegendList, type LegendListRenderItemProps } from '@legendapp/list';
import * as React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Skeleton loader for achievements
const AchievementsSkeleton = React.memo(() => (
  <ScrollView className="flex-1 px-5 pt-4" showsVerticalScrollIndicator={false}>
    <View className="mb-10">
      <View className="mb-4 h-12 w-48 rounded-lg bg-gray-200 dark:bg-gray-700" />
      <View className="h-16 w-full rounded-lg bg-gray-200 dark:bg-gray-700" />
    </View>
    <View className="mb-8 h-48 rounded-3xl bg-white/60 p-8 dark:bg-gray-900/60">
      <View className="mb-4 h-8 w-3/4 rounded-lg bg-gray-200 dark:bg-gray-700" />
      <View className="h-24 w-full rounded-lg bg-gray-200 dark:bg-gray-700" />
    </View>
    <View className="gap-5">
      {[1, 2, 3].map((i) => (
        <View key={i} className="h-32 rounded-2xl bg-white/60 dark:bg-gray-900/60" />
      ))}
    </View>
  </ScrollView>
));

export default function AchievementsScreen() {
  const { user, loading: userLoading } = useUser();
  const { achievements, loading: achievementsLoading } = useAchievements(user?.id || '');

  if (userLoading || achievementsLoading || !user) {
    return (
      <SafeAreaView className="flex-1 bg-gradient-to-br from-yellow-50 via-orange-50 to-amber-50 dark:from-gray-950 dark:via-yellow-950/30 dark:to-orange-950/30">
        <AchievementsSkeleton />
      </SafeAreaView>
    );
  }

  const unlockedTypes = new Set(achievements.map((a) => a.achievementType));
  const allAchievements = Object.values(ACHIEVEMENTS);

  const completionPercentage = Math.round((achievements.length / allAchievements.length) * 100);

  // Prepare data for LegendList - combine unlocked and all achievements
  type AchievementListItem = 
    | { type: 'header'; section: 'unlocked' | 'all' }
    | { type: 'achievement'; achievement: typeof allAchievements[0]; unlocked?: typeof achievements[0]; section: 'unlocked' | 'all' }
    | { type: 'footer' };

  const listData: AchievementListItem[] = [];
  
  // Add unlocked achievements section
  if (achievements.length > 0) {
    listData.push({ type: 'header', section: 'unlocked' });
    achievements
      .sort((a, b) => b.unlockedAt - a.unlockedAt)
      .forEach((achievement) => {
        const achievementDef = allAchievements.find(a => a.type === achievement.achievementType);
        if (achievementDef) {
          listData.push({ type: 'achievement', achievement: achievementDef, unlocked: achievement, section: 'unlocked' });
        }
      });
  }

  // Add all achievements section
  listData.push({ type: 'header', section: 'all' });
  allAchievements.forEach((achievement) => {
    const unlocked = achievements.find(a => a.achievementType === achievement.type);
    listData.push({ 
      type: 'achievement', 
      achievement,
      unlocked: unlocked || undefined,
      section: 'all'
    });
  });

  const renderItem = ({ item }: LegendListRenderItemProps<AchievementListItem>) => {
    if (item.type === 'header') {
      if (item.section === 'unlocked') {
        return (
          <View className="mb-6 mt-10 rounded-2xl bg-white/60 p-5 backdrop-blur-lg dark:bg-gray-900/60">
            <View className="flex-row items-center">
              <View className="mr-4 h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-yellow-400 to-orange-400">
                <Text className="text-2xl">✨</Text>
              </View>
              <View className="flex-1">
                <Text className="text-2xl font-black text-gray-900 tablet:text-3xl dark:text-white">
                  Unlocked Achievements
                </Text>
                <Text className="text-sm text-gray-600 dark:text-gray-400">
                  Your recent victories
                </Text>
              </View>
            </View>
          </View>
        );
      } else {
        return (
          <View className="mb-6 mt-10 rounded-2xl bg-white/60 p-5 backdrop-blur-lg dark:bg-gray-900/60">
            <View className="flex-row items-center">
              <View className="mr-4 h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-yellow-400 to-orange-400">
                <Text className="text-2xl">🏆</Text>
              </View>
              <View className="flex-1">
                <Text className="text-2xl font-black text-gray-900 tablet:text-3xl dark:text-white">
                  All Achievements
                </Text>
                <Text className="text-sm text-gray-600 dark:text-gray-400">
                  Complete collection
                </Text>
              </View>
            </View>
          </View>
        );
      }
    }

    if (item.type === 'achievement') {
      const { achievement, unlocked } = item;
      const isUnlocked = !!unlocked;

      if (isUnlocked && unlocked) {
        return (
          <View className="mb-5">
            <AchievementCard
              achievementType={achievement.type}
              unlockedAt={unlocked.unlockedAt}
            />
          </View>
        );
      }

  return (
        <View className="mb-5">
          <Card className="overflow-hidden border-0 bg-white/40 shadow-lg backdrop-blur-sm dark:bg-gray-800/40">
            <CardContent className="p-6 tablet:p-8">
              <View className="flex-row items-start">
                <View className="mr-6">
                  <View className="relative h-20 w-20 items-center justify-center overflow-hidden rounded-2xl bg-gray-200/80 dark:bg-gray-700/60 tablet:h-24 tablet:w-24">
                    <View className="absolute inset-0 bg-gradient-to-br from-gray-300/50 to-gray-400/50 dark:from-gray-600/50 dark:to-gray-700/50" />
                    <Text className="text-4xl opacity-50 tablet:text-5xl">{achievement.icon}</Text>
                    <View className="absolute inset-0 flex items-center justify-center">
                      <Text className="text-3xl">🔒</Text>
                    </View>
                  </View>
                </View>
                <View className="flex-1">
                  <Text className="mb-3 text-xl font-black text-gray-700 tablet:text-2xl dark:text-gray-300">
                    {achievement.name}
                  </Text>
                  <Text className="mb-4 text-sm leading-relaxed text-gray-600 tablet:text-base dark:text-gray-400">
                    {achievement.description}
                  </Text>
                  <View className="inline-flex rounded-xl bg-gradient-to-r from-yellow-100 to-orange-100 px-4 py-3 dark:from-yellow-900/40 dark:to-orange-900/40">
                    <Text className="text-xs font-bold text-yellow-800 tablet:text-sm dark:text-yellow-200">
                      🎯 {achievement.unlockCondition}
                    </Text>
                  </View>
                </View>
              </View>
            </CardContent>
          </Card>
        </View>
      );
    }

    return null;
  };

  const ListHeaderComponent = () => (
    <View className="px-5 pt-4 tablet:px-10 desktop:px-16">
        {/* Hero Header with Achievement Focus */}
        <View className="mb-10 tablet:mb-14">
          <View className="mb-5 flex-row items-center">
            <View className="mr-3 h-2 w-20 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500" />
            <Text className="text-xs font-extrabold uppercase tracking-[0.15em] text-yellow-700 dark:text-yellow-300">
              Your Progress
            </Text>
          </View>
          
          <Text className="mb-3 text-6xl font-black leading-none tracking-tighter text-gray-900 tablet:text-7xl desktop:text-8xl dark:text-white">
            Your
          </Text>
          <Text className="mb-5 bg-gradient-to-r from-yellow-600 via-orange-600 to-amber-600 bg-clip-text text-6xl font-black leading-none tracking-tighter text-transparent tablet:text-7xl desktop:text-8xl dark:from-yellow-400 dark:via-orange-400 dark:to-amber-400">
            Achievements
          </Text>
          
          <Text className="max-w-2xl text-xl leading-relaxed text-gray-700 tablet:text-2xl dark:text-gray-300">
            Celebrate every milestone on your hydration journey
          </Text>
        </View>
          
        {/* Enhanced Progress Section with Visual Impact */}
        <View className="mb-10 overflow-hidden rounded-3xl bg-gradient-to-br from-yellow-500 to-orange-500 p-8 shadow-2xl shadow-yellow-500/30 dark:from-yellow-600 dark:to-orange-600 dark:shadow-yellow-900/50 tablet:p-10">
          <View className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10" />
          <View className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-white/5" />
          
          <View className="relative">
            <View className="mb-6 flex-row items-start justify-between">
              <View className="flex-1">
                <Text className="mb-2 text-sm font-bold uppercase tracking-wider text-yellow-50">
                  Completion Status
                </Text>
                <View className="mb-2 flex-row items-end">
                  <Text className="text-6xl font-black text-white tablet:text-7xl">
                    {completionPercentage}
                  </Text>
                  <Text className="mb-3 ml-2 text-3xl font-black text-yellow-50">
                    %
                  </Text>
                </View>
                <Text className="text-lg font-semibold text-yellow-50">
                  {achievements.length} of {allAchievements.length} unlocked
                </Text>
              </View>
              <View className="h-24 w-24 items-center justify-center rounded-full bg-white/25 backdrop-blur-lg tablet:h-28 tablet:w-28">
                <Text className="text-5xl tablet:text-6xl">🏆</Text>
              </View>
            </View>
            
            <View className="mb-3 h-4 overflow-hidden rounded-full bg-white/30 shadow-inner">
              <View 
                className="h-full rounded-full bg-white shadow-lg"
                style={{ width: `${completionPercentage}%` }}
              />
            </View>
            <Text className="text-sm font-semibold text-yellow-50">
              {allAchievements.length - achievements.length} more to unlock!
                </Text>
              </View>
            </View>
          </View>
  );

  const ListFooterComponent = () => (
    achievements.length < allAchievements.length ? (
      <View className="mt-10 px-5 tablet:px-10 desktop:px-16">
        <View className="rounded-3xl bg-gradient-to-r from-yellow-100 to-orange-100 p-6 dark:from-yellow-900/30 dark:to-orange-900/30">
            <Text className="mb-3 text-center text-2xl font-black text-gray-900 dark:text-white">
              🚀 Keep Going!
            </Text>
            <Text className="text-center text-base leading-relaxed text-gray-700 dark:text-gray-300">
              You're doing great! Stay consistent with your hydration goals to unlock {allAchievements.length - achievements.length} more achievement{allAchievements.length - achievements.length !== 1 ? 's' : ''}.
            </Text>
          </View>
        <View className="pb-12" />
      </View>
    ) : <View className="pb-12" />
  );

  return (
    <SafeAreaView className="flex-1 bg-gradient-to-br from-yellow-50 via-orange-50 to-amber-50 dark:from-gray-950 dark:via-yellow-950/20 dark:to-orange-950/20">
      <LegendList
        data={listData}
        renderItem={renderItem}
        keyExtractor={(item, index) => {
          if (item.type === 'header') return `header-${item.section}`;
          if (item.type === 'achievement') return `achievement-${item.section}-${item.achievement.type}`;
          return `footer-${index}`;
        }}
        ListHeaderComponent={ListHeaderComponent}
        ListFooterComponent={ListFooterComponent}
        contentContainerStyle={{ 
          maxWidth: 1100, 
          alignSelf: 'center', 
          width: '100%',
          paddingHorizontal: 0
        }}
        showsVerticalScrollIndicator={false}
        recycleItems={true}
      />
    </SafeAreaView>
  );
}

