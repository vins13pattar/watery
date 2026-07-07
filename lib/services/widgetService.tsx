import React from 'react';
import { Platform } from 'react-native';
import { WaterProgressWidget } from '@/components/widget/WaterProgressWidget';
import { initDatabase } from '@/lib/db/database';
import { getFirstUser } from '@/lib/db/repositories/userRepository';
import { getTotalWaterIntakeForDay } from '@/lib/services/waterService';

export interface WidgetData {
  currentMl: number;
  goalMl: number;
}

/**
 * Read today's hydration progress for the home-screen widget.
 * Returns zeros when the user hasn't completed onboarding yet.
 */
export async function getWidgetData(): Promise<WidgetData> {
  await initDatabase();
  const user = await getFirstUser();

  if (!user) {
    return { currentMl: 0, goalMl: 0 };
  }

  const currentMl = await getTotalWaterIntakeForDay(user.id);
  return { currentMl, goalMl: user.dailyGoalMl };
}

/**
 * Push the latest progress to any home-screen widgets.
 * No-op on platforms without widget support (iOS, web).
 */
export async function syncWidgetData(): Promise<void> {
  if (Platform.OS !== 'android') {
    return;
  }

  // Lazy import so the native module is only touched on Android
  const { requestWidgetUpdate } = await import('react-native-android-widget');
  const data = await getWidgetData();

  await requestWidgetUpdate({
    widgetName: 'WaterProgress',
    renderWidget: () => (
      <WaterProgressWidget currentMl={data.currentMl} goalMl={data.goalMl} />
    ),
    widgetNotFound: () => {
      // No widget on the home screen — nothing to update
    },
  });
}
