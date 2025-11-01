import * as React from 'react';
import { View, Text, Dimensions } from 'react-native';
import {
  VictoryChart,
  VictoryLine,
  VictoryArea,
  VictoryAxis,
  VictoryTheme,
} from 'victory-native';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatWaterAmount } from '@/lib/utils/calculations';

export interface WeeklyTrendProps {
  data: Array<{ week: string; average: number; goal: number }>;
  className?: string;
}

const getScreenWidth = () => {
  const { width } = Dimensions.get('window');
  // Constrain max width for better desktop experience
  return Math.min(width - 64, 600);
};

export function WeeklyTrend({ data, className }: WeeklyTrendProps) {
  if (data.length === 0) {
    return (
      <Card className={className}>
        <CardHeader>
          <CardTitle>Weekly Trend</CardTitle>
        </CardHeader>
        <CardContent className="p-4">
          <Text className="text-center text-gray-500 dark:text-gray-400">
            No data available
          </Text>
        </CardContent>
      </Card>
    );
  }

  const chartData = data.map((item, index) => ({
    x: index + 1,
    y: item.average,
    label: formatWaterAmount(item.average),
  }));

  const goalData = data.map((item, index) => ({
    x: index + 1,
    y: item.goal,
  }));

  const maxY = Math.max(
    ...chartData.map((d) => d.y),
    ...goalData.map((d) => d.y)
  ) * 1.2;

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Weekly Average Trend</CardTitle>
      </CardHeader>
      <CardContent className="p-4">
        <View className="h-64 tablet:h-80">
          <VictoryChart
            theme={VictoryTheme.material}
            width={getScreenWidth()}
            height={240}
            domainPadding={20}
            padding={{ left: 50, right: 20, top: 20, bottom: 50 }}
          >
            <VictoryAxis
              tickFormat={(t) => {
                const week = data[t - 1];
                return week ? `Week ${t}` : '';
              }}
              style={{
                tickLabels: { fontSize: 10, fill: '#6B7280' },
                axis: { stroke: '#E5E7EB' },
              }}
            />
            <VictoryAxis
              dependentAxis
              tickFormat={(t) => formatWaterAmount(t)}
              style={{
                tickLabels: { fontSize: 10, fill: '#6B7280' },
                axis: { stroke: '#E5E7EB' },
              }}
            />
            <VictoryArea
              data={goalData}
              style={{
                data: {
                  fill: '#10B981',
                  fillOpacity: 0.2,
                  stroke: '#10B981',
                  strokeWidth: 2,
                },
              }}
            />
            <VictoryLine
              data={chartData}
              style={{
                data: {
                  stroke: '#0090E6',
                  strokeWidth: 3,
                },
              }}
              interpolation="natural"
            />
          </VictoryChart>
        </View>
        <View className="mt-2 flex-row items-center justify-center gap-4">
          <View className="flex-row items-center gap-2">
            <View className="h-3 w-3 rounded-full bg-primary-500" />
            <Text className="text-xs text-gray-600 dark:text-gray-400">
              Your Average
            </Text>
          </View>
          <View className="flex-row items-center gap-2">
            <View className="h-3 w-3 rounded-full bg-green-500" />
            <Text className="text-xs text-gray-600 dark:text-gray-400">
              Goal
            </Text>
          </View>
        </View>
      </CardContent>
    </Card>
  );
}

