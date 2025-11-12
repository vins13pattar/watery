import * as React from 'react';
import { View, ScrollView } from 'react-native';
import { Card, CardContent } from '@/components/ui/card';
import { WaterProgressBar } from './WaterProgressBar';
import { WaterLevelIndicator } from './WaterLevelIndicator';
import { QuickAddButtons } from './QuickAddButtons';

export interface WaterIntakeCardProps {
  currentIntake: number;
  dailyGoal: number;
  onAddWater: (amountMl: number, glassSizeId?: string) => void;
}

export function WaterIntakeCard({
  currentIntake,
  dailyGoal,
  onAddWater,
}: WaterIntakeCardProps) {
  return (
    <Card className="mb-8 overflow-hidden border-0 bg-white shadow-xl shadow-primary-200/20 dark:bg-gray-900 dark:shadow-primary-900/20">
      <CardContent className="p-6 tablet:p-8">
        <WaterProgressBar current={currentIntake} goal={dailyGoal} className="mb-8" />
        <WaterLevelIndicator current={currentIntake} goal={dailyGoal} className="mb-8" />
        <QuickAddButtons onAddWater={onAddWater} />
      </CardContent>
    </Card>
  );
}

