import * as React from 'react';
import { View, Text } from 'react-native';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { formatWaterAmount } from '@/lib/utils/calculations';
import { config } from '@/constants/config';

export interface GoalSettingsProps {
  currentGoal: number;
  calculatedGoal?: number;
  onSave: (goal: number) => Promise<void>;
  loading?: boolean;
  className?: string;
}

export function GoalSettings({
  currentGoal,
  calculatedGoal,
  onSave,
  loading = false,
  className,
}: GoalSettingsProps) {
  const [goal, setGoal] = React.useState(currentGoal.toString());
  const [error, setError] = React.useState<string>('');

  // Reset the input when the saved goal changes (state-adjustment-during-render pattern)
  const [prevGoal, setPrevGoal] = React.useState(currentGoal);
  if (prevGoal !== currentGoal) {
    setPrevGoal(currentGoal);
    setGoal(currentGoal.toString());
  }

  const validate = () => {
    const goalNum = parseFloat(goal);
    if (isNaN(goalNum) || goalNum < config.minWaterGoal || goalNum > config.maxWaterGoal) {
      setError(`Daily goal must be between ${formatWaterAmount(config.minWaterGoal)} and ${formatWaterAmount(config.maxWaterGoal)}`);
      return false;
    }
    setError('');
    return true;
  };

  const handleSave = async () => {
    if (!validate()) return;
    await onSave(parseFloat(goal));
  };

  const useCalculated = () => {
    if (calculatedGoal) {
      setGoal(calculatedGoal.toString());
      setError('');
    }
  };

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Daily Water Goal</CardTitle>
        <CardDescription>
          Set your daily water intake target in milliliters
        </CardDescription>
      </CardHeader>
      <CardContent className="gap-4">
        <Input
          label="Daily Goal (ml)"
          value={goal}
          onChangeText={setGoal}
          keyboardType="numeric"
          error={error}
          placeholder="2000"
        />

        {calculatedGoal && calculatedGoal !== currentGoal && (
          <View className="rounded-lg bg-primary-50 p-3 dark:bg-primary-900/20">
            <Text className="mb-2 text-sm text-gray-700 dark:text-gray-300">
              Based on your profile, we recommend:{' '}
              <Text className="font-semibold">{formatWaterAmount(calculatedGoal)}</Text>
            </Text>
            <Button onPress={useCalculated} variant="outline" size="sm">
              Use Recommended Goal
            </Button>
          </View>
        )}

        <View className="mt-2">
          <Text className="text-sm text-gray-600 dark:text-gray-400">
            Current goal: <Text className="font-semibold">{formatWaterAmount(currentGoal)}</Text>
          </Text>
        </View>

        <Button onPress={handleSave} disabled={loading} className="mt-2">
          {loading ? 'Saving...' : 'Update Goal'}
        </Button>
      </CardContent>
    </Card>
  );
}

