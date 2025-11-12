import { useEffect, useState, useMemo } from 'react';
import { getWaterIntakeForRange, getAllWaterIntakes } from '@/lib/services/waterService';
import { getWeekRange, getMonthRange, getDayRange } from '@/lib/utils/dateUtils';
import { startOfWeek, endOfWeek, eachWeekOfInterval, format, subWeeks } from 'date-fns';
import { dataCache, createCacheKey } from '@/lib/utils/cache';

export interface DailyData {
  date: Date;
  amount: number;
}

export interface WeeklyData {
  week: string;
  average: number;
  goal: number;
}

export interface MonthlyData {
  date: Date;
  amount: number;
  goal: number;
}

export interface ReportStats {
  totalConsumed: number;
  averageDaily: number;
  bestStreak: number;
  totalDays: number;
  goalMetDays: number;
}

export function useReports(userId: string) {
  const [dailyData, setDailyData] = useState<DailyData[]>([]);
  const [weeklyData, setWeeklyData] = useState<WeeklyData[]>([]);
  const [monthlyData, setMonthlyData] = useState<MonthlyData[]>([]);
  const [stats, setStats] = useState<ReportStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [dailyGoal, setDailyGoal] = useState(0);

  useEffect(() => {
    loadReports();
  }, [userId]);

  const loadReports = async () => {
    try {
      // Check cache first
      const cacheKey = createCacheKey('reports', userId);
      const cached = dataCache.get<{
        daily: DailyData[];
        weekly: WeeklyData[];
        monthly: MonthlyData[];
        stats: ReportStats | null;
      }>(cacheKey);

      if (cached) {
        setDailyData(cached.daily);
        setWeeklyData(cached.weekly);
        setMonthlyData(cached.monthly);
        setStats(cached.stats);
        setLoading(false);
        return;
      }

      setLoading(true);
      
      // Get all water intakes
      const allIntakes = await getAllWaterIntakes(userId);
      
      if (allIntakes.length === 0) {
        setLoading(false);
        return;
      }

      // Calculate daily data for last 7 days
      const last7Days: DailyData[] = [];
      for (let i = 6; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        const { start, end } = getDayRange(date);
        const dayIntakes = allIntakes.filter(
          (intake) => intake.timestamp >= start && intake.timestamp <= end
        );
        const total = dayIntakes.reduce((sum, intake) => sum + intake.amountMl, 0);
        last7Days.push({ date, amount: total });
      }
      setDailyData(last7Days);

      // Calculate weekly data for last 8 weeks
      const weeks: WeeklyData[] = [];
      for (let i = 7; i >= 0; i--) {
        const weekStart = startOfWeek(subWeeks(new Date(), i), { weekStartsOn: 1 });
        const weekEnd = endOfWeek(weekStart, { weekStartsOn: 1 });
        const weekIntakes = allIntakes.filter(
          (intake) =>
            intake.timestamp >= weekStart.getTime() &&
            intake.timestamp <= weekEnd.getTime()
        );
        
        if (weekIntakes.length > 0) {
          const total = weekIntakes.reduce((sum, intake) => sum + intake.amountMl, 0);
          const average = total / 7; // Average per day
          weeks.push({
            week: format(weekStart, 'MMM dd'),
            average,
            goal: dailyGoal || 2000,
          });
        }
      }
      setWeeklyData(weeks);

      // Calculate monthly data for current month
      const { start, end } = getMonthRange(new Date());
      const monthIntakes = allIntakes.filter(
        (intake) => intake.timestamp >= start && intake.timestamp <= end
      );
      
      // Group by day
      const dailyMap = new Map<string, number>();
      monthIntakes.forEach((intake) => {
        const dateKey = format(new Date(intake.timestamp), 'yyyy-MM-dd');
        dailyMap.set(dateKey, (dailyMap.get(dateKey) || 0) + intake.amountMl);
      });

      const monthly: MonthlyData[] = [];
      dailyMap.forEach((amount, dateKey) => {
        monthly.push({
          date: new Date(dateKey),
          amount,
          goal: dailyGoal || 2000,
        });
      });
      setMonthlyData(monthly.sort((a, b) => a.date.getTime() - b.date.getTime()));

      // Calculate stats
      const totalConsumed = allIntakes.reduce((sum, intake) => sum + intake.amountMl, 0);
      const uniqueDays = new Set(
        allIntakes.map((intake) => format(new Date(intake.timestamp), 'yyyy-MM-dd'))
      ).size;
      const goalMetDays = monthly.filter((day) => day.amount >= day.goal).length;

      const statsData = {
        totalConsumed,
        averageDaily: totalConsumed / (uniqueDays || 1),
        bestStreak: 0, // Will be populated from useStreaks hook in component
        totalDays: uniqueDays,
        goalMetDays,
      };
      setStats(statsData);

      // Cache for 2 minutes (reuse cacheKey from above)
      dataCache.set(cacheKey, {
        daily: last7Days,
        weekly: weeks,
        monthly: monthly,
        stats: statsData,
      }, 120000);
    } catch (error) {
      console.error('Error loading reports:', error);
    } finally {
      setLoading(false);
    }
  };

  return {
    dailyData,
    weeklyData,
    monthlyData,
    stats,
    loading,
    dailyGoal,
    setDailyGoal,
    refresh: loadReports,
  };
}

