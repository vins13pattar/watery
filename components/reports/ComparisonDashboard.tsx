import * as React from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { formatWaterAmount } from '@/lib/utils/calculations';
import type { ComparisonData } from '@/lib/services/comparisonService';

export interface ComparisonDashboardProps {
  data: ComparisonData | null;
  loading: boolean;
  className?: string;
}

export function ComparisonDashboard({
  data,
  loading,
  className,
}: ComparisonDashboardProps) {
  if (loading) {
    return (
      <Card className={className}>
        <CardHeader>
          <CardTitle>Comparison</CardTitle>
        </CardHeader>
        <CardContent className="p-4">
          <View className="items-center justify-center py-8">
            <ActivityIndicator size="large" color="#0090E6" />
            <Text className="mt-4 text-sm text-gray-600 dark:text-gray-400">
              Loading comparison data...
            </Text>
          </View>
        </CardContent>
      </Card>
    );
  }

  if (!data) {
    return (
      <Card className={className}>
        <CardHeader>
          <CardTitle>Comparison</CardTitle>
        </CardHeader>
        <CardContent className="p-4">
          <Text className="text-center text-gray-600 dark:text-gray-400">
            Comparison data not available. Enable cloud sync to see how you compare
            with similar users.
          </Text>
        </CardContent>
      </Card>
    );
  }

  const isAboveAverage = data.userAverage >= data.demographicAverage;
  const difference = Math.abs(data.userAverage - data.demographicAverage);
  const differencePercentage = Math.round(
    (difference / data.demographicAverage) * 100
  );

  const getPercentileLabel = (percentile: number): string => {
    if (percentile >= 90) return 'Excellent';
    if (percentile >= 75) return 'Great';
    if (percentile >= 50) return 'Good';
    if (percentile >= 25) return 'Fair';
    return 'Needs Improvement';
  };

  const getPercentileColor = (percentile: number): 'success' | 'warning' | 'destructive' => {
    if (percentile >= 75) return 'success';
    if (percentile >= 50) return 'warning';
    return 'destructive';
  };

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Your Ranking</CardTitle>
      </CardHeader>
      <CardContent className="p-4">
        <View className="mb-4 items-center">
          <Text className="mb-2 text-3xl font-bold text-gray-900 dark:text-gray-100">
            {data.percentile}
            <Text className="text-lg text-gray-600 dark:text-gray-400">th</Text>
          </Text>
          <Badge variant={getPercentileColor(data.percentile)}>
            {getPercentileLabel(data.percentile)}
          </Badge>
          <Text className="mt-2 text-xs text-gray-600 dark:text-gray-400">
            Among {data.totalUsers} similar users
          </Text>
        </View>

        <View className="mb-4">
          <View className="mb-2 flex-row items-center justify-between">
            <Text className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Your Average
            </Text>
            <Text className="text-sm font-semibold text-gray-900 dark:text-gray-100">
              {formatWaterAmount(data.userAverage)}
            </Text>
          </View>
          <View className="mb-2 flex-row items-center justify-between">
            <Text className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Demographic Average
            </Text>
            <Text className="text-sm font-semibold text-gray-600 dark:text-gray-400">
              {formatWaterAmount(data.demographicAverage)}
            </Text>
          </View>
          <Progress
            value={(data.userAverage / data.demographicAverage) * 100}
            className="mt-2 h-2"
          />
        </View>

        <View className="rounded-lg bg-primary-50 p-3 dark:bg-primary-900/20">
          <Text className="text-center text-sm text-gray-700 dark:text-gray-300">
            You&apos;re{' '}
            <Text className="font-semibold">
              {isAboveAverage ? 'above' : 'below'}
            </Text>{' '}
            the average by {formatWaterAmount(difference)} ({differencePercentage}
            %)
          </Text>
        </View>
      </CardContent>
    </Card>
  );
}

