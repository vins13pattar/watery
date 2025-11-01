import * as React from 'react';
import { View, Text, Dimensions } from 'react-native';
import { VictoryChart, VictoryBar, VictoryAxis, VictoryTheme } from 'victory-native';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatWaterAmount } from '@/lib/utils/calculations';
import { formatDate } from '@/lib/utils/dateUtils';

export interface DailyChartProps {
  data: Array<{ date: Date; amount: number }>;
  goal?: number;
  className?: string;
}

const getScreenWidth = () => {
  const { width } = Dimensions.get('window');
  // Constrain max width for better desktop experience
  return Math.min(width - 64, 600);
};

export function DailyChart({ data, goal, className }: DailyChartProps) {
  if (data.length === 0) {
    return (
      <Card className={className}>
        <CardHeader>
          <CardTitle>Daily Intake</CardTitle>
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
    y: item.amount,
    label: formatWaterAmount(item.amount),
  }));

  const maxY = Math.max(...chartData.map((d) => d.y), goal || 0) * 1.2;

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Daily Intake (Last 7 Days)</CardTitle>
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
                const date = data[t - 1];
                return date ? formatDate(date.date.getTime(), 'MMM dd').split(' ')[1] : '';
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
            <VictoryBar
              data={chartData}
              style={{
                data: {
                  fill: '#0090E6',
                  width: 30,
                },
              }}
              cornerRadius={{ top: 4 }}
            />
            {goal && (
              <VictoryBar
                data={chartData.map((d) => ({ ...d, y: goal }))}
                style={{
                  data: {
                    fill: '#10B981',
                    fillOpacity: 0.3,
                    width: 30,
                  },
                }}
              />
            )}
          </VictoryChart>
        </View>
        {goal && (
          <View className="mt-2 flex-row items-center justify-center gap-4">
            <View className="flex-row items-center gap-2">
              <View className="h-3 w-3 rounded bg-primary-500" />
              <Text className="text-xs text-gray-600 dark:text-gray-400">
                Your Intake
              </Text>
            </View>
            <View className="flex-row items-center gap-2">
              <View className="h-3 w-3 rounded bg-green-500 opacity-30" />
              <Text className="text-xs text-gray-600 dark:text-gray-400">
                Daily Goal
              </Text>
            </View>
          </View>
        )}
      </CardContent>
    </Card>
  );
}

