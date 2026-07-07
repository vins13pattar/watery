import React from 'react';
import type { WidgetTaskHandlerProps } from 'react-native-android-widget';
import { WaterProgressWidget } from '@/components/widget/WaterProgressWidget';
import { initDatabase } from '@/lib/db/database';
import { getFirstUser } from '@/lib/db/repositories/userRepository';
import { getWidgetData } from '@/lib/services/widgetService';
import { addWaterIntake } from '@/lib/services/waterService';
import { updateStreak } from '@/lib/services/streakService';
import { checkAndUnlockAchievements } from '@/lib/services/achievementService';
import { dataCache } from '@/lib/utils/cache';

const DEFAULT_QUICK_ADD_ML = 250;

/**
 * Handles all widget lifecycle events (added, update, resize, click).
 * Runs headless — it may execute while the app is not open, so it
 * initializes the database itself before reading or writing.
 */
export async function widgetTaskHandler(props: WidgetTaskHandlerProps) {
  const { widgetInfo, widgetAction, clickAction, clickActionData, renderWidget } = props;

  if (widgetInfo.widgetName !== 'WaterProgress') {
    return;
  }

  switch (widgetAction) {
    case 'WIDGET_ADDED':
    case 'WIDGET_UPDATE':
    case 'WIDGET_RESIZED': {
      const data = await getWidgetData();
      renderWidget(
        <WaterProgressWidget currentMl={data.currentMl} goalMl={data.goalMl} />
      );
      break;
    }

    case 'WIDGET_CLICK': {
      if (clickAction === 'ADD_WATER') {
        await handleQuickAdd(Number(clickActionData?.amountMl) || DEFAULT_QUICK_ADD_ML);
        const data = await getWidgetData();
        renderWidget(
          <WaterProgressWidget currentMl={data.currentMl} goalMl={data.goalMl} />
        );
      }
      break;
    }

    case 'WIDGET_DELETED':
      // Nothing to clean up
      break;
  }
}

async function handleQuickAdd(amountMl: number): Promise<void> {
  try {
    await initDatabase();
    const user = await getFirstUser();

    if (!user) {
      // User hasn't onboarded yet — nothing to log against
      return;
    }

    await addWaterIntake(user.id, amountMl, Date.now());
    await updateStreak(user.id);
    await checkAndUnlockAchievements(user.id);

    // Invalidate in-app caches so the app reflects the new intake
    dataCache.invalidatePattern('water-intake');
    dataCache.invalidatePattern(`streaks:${user.id}`);
  } catch (error) {
    console.error('Widget quick-add failed:', error);
  }
}
