import * as React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatDate, getDayRange } from '@/lib/utils/dateUtils';
import { cn } from '@/lib/utils';
import { startOfMonth, endOfMonth, eachDayOfInterval, format, isSameDay } from 'date-fns';

export interface CalendarHeatmapProps {
  data: Array<{ date: Date; amount: number; goal: number }>;
  className?: string;
}

export function CalendarHeatmap({ data, className }: CalendarHeatmapProps) {
  const today = new Date();
  const monthStart = startOfMonth(today);
  const monthEnd = endOfMonth(today);
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const getIntensity = (amount: number, goal: number): number => {
    if (amount === 0) return 0;
    const percentage = (amount / goal) * 100;
    if (percentage >= 100) return 4;
    if (percentage >= 75) return 3;
    if (percentage >= 50) return 2;
    if (percentage >= 25) return 1;
    return 0;
  };

  const getColorForIntensity = (intensity: number): string => {
    const colors = [
      'bg-gray-100 dark:bg-gray-800', // 0 - no data
      'bg-red-200 dark:bg-red-900', // 1 - 0-25%
      'bg-orange-300 dark:bg-orange-800', // 2 - 25-50%
      'bg-yellow-400 dark:bg-yellow-700', // 3 - 50-75%
      'bg-green-500 dark:bg-green-600', // 4 - 75-100%+
    ];
    return colors[intensity] || colors[0];
  };

  const getDayData = (date: Date) => {
    return data.find((item) => isSameDay(item.date, date));
  };

  // Get first day of week for month start
  const firstDayOfWeek = monthStart.getDay();
  const daysToShow = [...Array(firstDayOfWeek).fill(null), ...daysInMonth];

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>This Month</CardTitle>
      </CardHeader>
      <CardContent className="p-4">
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View>
            <View className="mb-2 flex-row gap-1">
              {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, index) => (
                <View key={index} className="h-6 w-8 items-center justify-center">
                  <Text className="text-xs font-medium text-gray-500 dark:text-gray-400">
                    {day}
                  </Text>
                </View>
              ))}
            </View>
            <View className="flex-row flex-wrap gap-1" style={{ width: 280 }}>
              {daysToShow.map((date, index) => {
                if (!date) {
                  return <View key={index} className="h-8 w-8" />;
                }

                const dayData = getDayData(date);
                const intensity = dayData
                  ? getIntensity(dayData.amount, dayData.goal)
                  : 0;
                const isToday = isSameDay(date, today);

                return (
                  <View
                    key={index}
                    className={cn(
                      'h-8 w-8 rounded border-2',
                      getColorForIntensity(intensity),
                      isToday && 'border-primary-500 dark:border-primary-400'
                    )}
                  />
                );
              })}
            </View>
            <View className="mt-4 flex-row items-center justify-between">
              <Text className="text-xs text-gray-600 dark:text-gray-400">
                Less
              </Text>
              <View className="flex-row gap-1">
                <View className="h-3 w-3 rounded bg-gray-100 dark:bg-gray-800" />
                <View className="h-3 w-3 rounded bg-red-200 dark:bg-red-900" />
                <View className="h-3 w-3 rounded bg-orange-300 dark:bg-orange-800" />
                <View className="h-3 w-3 rounded bg-yellow-400 dark:bg-yellow-700" />
                <View className="h-3 w-3 rounded bg-green-500 dark:bg-green-600" />
              </View>
              <Text className="text-xs text-gray-600 dark:text-gray-400">
                More
              </Text>
            </View>
          </View>
        </ScrollView>
      </CardContent>
    </Card>
  );
}

