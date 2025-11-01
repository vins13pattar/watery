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
    <Card className="mb-6">
      <CardContent className="p-6">
        <WaterProgressBar current={currentIntake} goal={dailyGoal} className="mb-6" />
        <WaterLevelIndicator current={currentIntake} goal={dailyGoal} className="mb-6" />
        <QuickAddButtons onAddWater={onAddWater} />
      </CardContent>
    </Card>
  );
}

