import * as React from 'react';
import { ScrollView, View, Text } from 'react-native';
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

// Skeleton loader for reports
const ReportsSkeleton = React.memo(() => (
  <ScrollView className="flex-1 px-5 pt-4" showsVerticalScrollIndicator={false}>
    <View className="mb-10">
      <View className="mb-4 h-12 w-48 rounded-lg bg-gray-200 dark:bg-gray-700" />
      <View className="h-16 w-full rounded-lg bg-gray-200 dark:bg-gray-700" />
    </View>
    <View className="mb-8 h-48 rounded-3xl bg-white/60 p-8 dark:bg-gray-900/60">
      <View className="mb-4 h-8 w-3/4 rounded-lg bg-gray-200 dark:bg-gray-700" />
      <View className="h-24 w-full rounded-lg bg-gray-200 dark:bg-gray-700" />
    </View>
    <View className="flex-row gap-4">
      <View className="h-32 flex-1 rounded-2xl bg-white/60 dark:bg-gray-900/60" />
      <View className="h-32 flex-1 rounded-2xl bg-white/60 dark:bg-gray-900/60" />
    </View>
  </ScrollView>
));
ReportsSkeleton.displayName = 'ReportsSkeleton';


export default function ReportsScreen() {
  const { user, loading: userLoading } = useUser();
  const { longestStreak } = useStreaks(user?.id || '');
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
  }, [user, setDailyGoal]);

  if (userLoading || reportsLoading) {
    return (
      <SafeAreaView className="flex-1 bg-gradient-to-br from-blue-50 via-indigo-50 to-violet-50 dark:from-gray-950 dark:via-blue-950/30 dark:to-indigo-950/30">
        <ReportsSkeleton />
      </SafeAreaView>
    );
  }

  if (!user) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-violet-50 dark:from-gray-950 dark:via-blue-950/30 dark:to-indigo-950/30">
        <View className="rounded-3xl bg-white/80 p-8 shadow-2xl dark:bg-gray-900/80">
          <Text className="text-center text-xl font-bold text-gray-700 dark:text-gray-300">
            No user data available
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  const statsWithStreak = stats
    ? {
        ...stats,
        bestStreak: longestStreak,
      }
    : null;

  const successRate = statsWithStreak 
    ? Math.round((statsWithStreak.goalMetDays / (statsWithStreak.totalDays || 1)) * 100)
    : 0;

  return (
    <SafeAreaView className="flex-1 bg-gradient-to-br from-blue-50 via-indigo-50 to-violet-50 dark:from-gray-950 dark:via-blue-950/20 dark:to-indigo-950/20">
      <ScrollView 
        className="flex-1 px-5 pt-4 tablet:px-10 desktop:px-16" 
        contentContainerStyle={{ maxWidth: 1400, alignSelf: 'center', width: '100%', paddingBottom: 48 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Header with Analytics Focus */}
        <View className="mb-10 tablet:mb-14">
          <View className="mb-5 flex-row items-center">
            <View className="mr-3 h-2 w-20 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500" />
            <Text className="text-xs font-extrabold uppercase tracking-[0.15em] text-blue-700 dark:text-blue-300">
              Analytics Dashboard
            </Text>
          </View>
          
          <Text className="mb-3 text-6xl font-black leading-none tracking-tighter text-gray-900 tablet:text-7xl desktop:text-8xl dark:text-white">
            Your
          </Text>
          <Text className="mb-5 bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-6xl font-black leading-none tracking-tighter text-transparent tablet:text-7xl desktop:text-8xl dark:from-blue-400 dark:via-indigo-400 dark:to-violet-400">
            Reports
          </Text>
          
          <Text className="max-w-2xl text-xl leading-relaxed text-gray-700 tablet:text-2xl dark:text-gray-300">
            Insights and patterns from your hydration journey
          </Text>
        </View>

        {/* Enhanced Stats Overview - Hero Section */}
        {statsWithStreak && (
          <View className="mb-10 overflow-hidden rounded-3xl bg-gradient-to-br from-blue-500 to-indigo-600 p-8 shadow-2xl shadow-blue-500/30 dark:from-blue-600 dark:to-indigo-700 dark:shadow-blue-900/50 tablet:p-10">
            <View className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-white/10" />
            <View className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-white/5" />
            
            <View className="relative">
              <Text className="mb-6 text-sm font-bold uppercase tracking-wider text-blue-50">
                Success Rate
              </Text>
              <View className="mb-8 flex-row items-end">
                <Text className="text-7xl font-black text-white tablet:text-8xl">
                  {successRate}
                </Text>
                <Text className="mb-4 ml-3 text-4xl font-black text-blue-50">
                  %
                </Text>
              </View>
              
              <View className="mb-3 h-4 overflow-hidden rounded-full bg-white/30 shadow-inner">
                <View 
                  className="h-full rounded-full bg-white shadow-lg"
                  style={{ width: `${successRate}%` }}
                />
              </View>
              
              <Text className="mb-8 text-lg font-semibold text-blue-50">
                {statsWithStreak.goalMetDays} of {statsWithStreak.totalDays} days you hit your goal
              </Text>
              
              <View className="flex-row flex-wrap gap-4">
                <View className="flex-1 min-w-[140px] rounded-2xl bg-white/25 p-5 backdrop-blur-lg">
                  <Text className="mb-1 text-xs font-semibold uppercase tracking-wider text-blue-50">
                    Best Streak
                  </Text>
                  <View className="flex-row items-end">
                    <Text className="text-3xl font-black text-white">
                      {statsWithStreak.bestStreak}
                    </Text>
                    <Text className="mb-1 ml-2 text-base font-bold text-blue-50">
                      days
                    </Text>
                  </View>
                </View>
                
                <View className="flex-1 min-w-[140px] rounded-2xl bg-white/25 p-5 backdrop-blur-lg">
                  <Text className="mb-1 text-xs font-semibold uppercase tracking-wider text-blue-50">
                    Daily Average
                  </Text>
                  <Text className="text-3xl font-black text-white">
                    {statsWithStreak.averageDaily}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        )}

        {/* Enhanced Stats Cards Grid */}
        {statsWithStreak && (
          <View className="mb-10 flex-row flex-wrap gap-6">
            <StatsCard
              title="Total Consumed"
              value={statsWithStreak.totalConsumed}
              icon="💧"
              className="flex-1 min-w-[160px] tablet:min-w-[220px]"
            />
            <StatsCard
              title="Daily Average"
              value={statsWithStreak.averageDaily}
              icon="📊"
              className="flex-1 min-w-[160px] tablet:min-w-[220px]"
            />
            <StatsCard
              title="Best Streak"
              value={`${statsWithStreak.bestStreak} days`}
              icon="🔥"
              className="flex-1 min-w-[160px] tablet:min-w-[220px]"
            />
            <StatsCard
              title="Goal Met Days"
              value={`${statsWithStreak.goalMetDays}/${statsWithStreak.totalDays}`}
              subtitle={`${successRate}% success rate`}
              icon="✅"
              className="flex-1 min-w-[160px] tablet:min-w-[220px]"
            />
          </View>
        )}

        {/* Charts Section with Enhanced Visual Hierarchy */}
        <View className="mb-10 rounded-3xl bg-white/80 p-6 shadow-xl backdrop-blur-lg dark:bg-gray-900/80 tablet:p-8">
          <View className="mb-6 flex-row items-center">
            <Text className="text-3xl mr-3">📈</Text>
            <Text className="text-2xl font-black text-gray-900 dark:text-white">
              Daily Insights
            </Text>
          </View>
          <DailyChart
            data={dailyData}
            goal={dailyGoal}
          />
        </View>

        <View className="mb-10 rounded-3xl bg-white/80 p-6 shadow-xl backdrop-blur-lg dark:bg-gray-900/80 tablet:p-8">
          <View className="mb-6 flex-row items-center">
            <Text className="text-3xl mr-3">📊</Text>
            <Text className="text-2xl font-black text-gray-900 dark:text-white">
              Weekly Trends
            </Text>
          </View>
          <WeeklyTrend data={weeklyData} />
        </View>

        <View className="mb-10 rounded-3xl bg-white/80 p-6 shadow-xl backdrop-blur-lg dark:bg-gray-900/80 tablet:p-8">
          <View className="mb-6 flex-row items-center">
            <Text className="text-3xl mr-3">🗓️</Text>
            <Text className="text-2xl font-black text-gray-900 dark:text-white">
              Monthly Heatmap
            </Text>
          </View>
          <CalendarHeatmap
            data={monthlyData}
          />
        </View>

        <View className="mb-8 rounded-3xl bg-white/80 p-6 shadow-xl backdrop-blur-lg dark:bg-gray-900/80 tablet:p-8">
          <View className="mb-6 flex-row items-center">
            <Text className="text-3xl mr-3">🏅</Text>
            <Text className="text-2xl font-black text-gray-900 dark:text-white">
              Comparison Dashboard
            </Text>
          </View>
          <ComparisonDashboard
            data={comparisonData}
            loading={comparisonLoading}
          />
        </View>

        {/* Insights Footer */}
        <View className="rounded-3xl bg-gradient-to-r from-blue-100 to-indigo-100 p-6 dark:from-blue-900/30 dark:to-indigo-900/30">
          <Text className="mb-3 text-lg font-black text-gray-900 dark:text-white">
            💡 Data Insight
          </Text>
          <Text className="text-base leading-relaxed text-gray-700 dark:text-gray-300">
            Tracking your hydration patterns helps you identify trends and optimize your water intake for better health outcomes.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

