import * as React from 'react';
import { ScrollView, View, Text, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { DailyChart } from '@/components/reports/DailyChart';
import { WeeklyTrend } from '@/components/reports/WeeklyTrend';
import { CalendarHeatmap } from '@/components/reports/CalendarHeatmap';
import { StatsCard } from '@/components/reports/StatsCard';
import { ComparisonDashboard } from '@/components/reports/ComparisonDashboard';
import { useUser } from '@/lib/hooks/useUser';
import { useReports } from '@/lib/hooks/useReports';
import { useStreaks } from '@/lib/hooks/useStreaks';
import { useComparison } from '@/lib/hooks/useComparison';

export default function ReportsScreen() {
  const { user, loading: userLoading } = useUser();
  const { currentStreak, longestStreak } = useStreaks(user?.id || '');
  const {
    dailyData,
    weeklyData,
    monthlyData,
    stats,
    loading: reportsLoading,
    dailyGoal,
    setDailyGoal,
  } = useReports(user?.id || '');
  const { data: comparisonData, loading: comparisonLoading } = useComparison(user);

  React.useEffect(() => {
    if (user) {
      setDailyGoal(user.dailyGoalMl);
    }
  }, [user]);

  if (userLoading || reportsLoading) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-gray-50 dark:bg-gray-900">
        <ActivityIndicator size="large" color="#0090E6" />
        <Text className="mt-4 text-gray-600 dark:text-gray-400">Loading reports...</Text>
      </SafeAreaView>
    );
  }

  if (!user) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-gray-50 dark:bg-gray-900">
        <Text className="text-gray-600 dark:text-gray-400">No user data available</Text>
      </SafeAreaView>
    );
  }

  const statsWithStreak = stats
    ? {
        ...stats,
        bestStreak: longestStreak,
      }
    : null;

  return (
    <SafeAreaView className="flex-1 bg-gray-50 dark:bg-gray-900">
      <ScrollView 
        className="flex-1 px-4 pt-6 tablet:px-8 desktop:px-12" 
        contentContainerStyle={{ maxWidth: 1200, alignSelf: 'center', width: '100%' }}
        showsVerticalScrollIndicator={false}
      >
        <View className="mb-6 tablet:mb-8">
          <Text className="mb-2 text-3xl tablet:text-4xl desktop:text-5xl font-bold text-gray-900 dark:text-gray-100">
            Reports
          </Text>
          <Text className="text-base tablet:text-lg text-gray-600 dark:text-gray-400">
            View your hydration analytics
          </Text>
        </View>

        {statsWithStreak && (
          <View className="mb-6 flex-row flex-wrap gap-3 tablet:gap-4">
            <StatsCard
              title="Total Consumed"
              value={statsWithStreak.totalConsumed}
              icon="💧"
              className="flex-1 min-w-[140px] tablet:min-w-[180px] desktop:min-w-[200px]"
            />
            <StatsCard
              title="Daily Average"
              value={statsWithStreak.averageDaily}
              icon="📊"
              className="flex-1 min-w-[140px] tablet:min-w-[180px] desktop:min-w-[200px]"
            />
            <StatsCard
              title="Best Streak"
              value={`${statsWithStreak.bestStreak} days`}
              icon="🔥"
              className="flex-1 min-w-[140px] tablet:min-w-[180px] desktop:min-w-[200px]"
            />
            <StatsCard
              title="Goal Met Days"
              value={`${statsWithStreak.goalMetDays}/${statsWithStreak.totalDays}`}
              subtitle={`${Math.round((statsWithStreak.goalMetDays / (statsWithStreak.totalDays || 1)) * 100)}% success rate`}
              icon="✅"
              className="flex-1 min-w-[140px] tablet:min-w-[180px] desktop:min-w-[200px]"
            />
          </View>
        )}

        <DailyChart
          data={dailyData}
          goal={dailyGoal}
          className="mb-6"
        />

        <WeeklyTrend data={weeklyData} className="mb-6" />

        <CalendarHeatmap
          data={monthlyData}
          className="mb-6"
        />

        <ComparisonDashboard
          data={comparisonData}
          loading={comparisonLoading}
          className="mb-6"
        />
      </ScrollView>
    </SafeAreaView>
  );
}

