import { useCallback, useEffect, useMemo, useState } from 'react';
import { addWaterIntake, getTotalWaterIntakeForDay, getAllWaterIntakes } from '@/lib/services/waterService';
import { updateStreak } from '@/lib/services/streakService';
import { checkAndUnlockAchievements } from '@/lib/services/achievementService';
import { calculateXP } from '@/lib/utils/calculations';
import { dataCache, createCacheKey } from '@/lib/utils/cache';
import { syncWidgetData } from '@/lib/services/widgetService';

export function useWaterIntake(userId?: string | null, date: Date = new Date()) {
  const [currentIntake, setCurrentIntake] = useState(0);
  const [totalXP, setTotalXP] = useState(0);
  const [loading, setLoading] = useState(true);

  const normalizedDateKey = `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
  const normalizedDate = useMemo(() => {
    const base = new Date(date);
    base.setHours(0, 0, 0, 0);
    return base;
  }, [normalizedDateKey]);

  const loadWaterIntake = useCallback(async () => {
    if (!userId) {
      setCurrentIntake(0);
      setTotalXP(0);
      setLoading(false);
      return;
    }

    try {
      // Check cache first
      const cacheKey = createCacheKey('water-intake', userId, normalizedDateKey);
      const cached = dataCache.get<{ intake: number; xp: number }>(cacheKey);
      
      if (cached) {
        setCurrentIntake(cached.intake);
        setTotalXP(cached.xp);
        setLoading(false);
        return;
      }

      setLoading(true);
      const total = await getTotalWaterIntakeForDay(userId, normalizedDate);
      setCurrentIntake(total);
      
      // Calculate total XP from all intakes
      const allIntakes = await getAllWaterIntakes(userId);
      const xp = allIntakes.reduce((sum, intake) => sum + calculateXP(intake.amountMl), 0);
      setTotalXP(xp);

      // Cache the results for 30 seconds
      dataCache.set(cacheKey, { intake: total, xp }, 30000);
    } catch (error) {
      console.error('Error loading water intake:', error);
    } finally {
      setLoading(false);
    }
  }, [normalizedDate, userId, normalizedDateKey]);

  useEffect(() => {
    loadWaterIntake();
  }, [loadWaterIntake]);

  const handleAddWater = async (amountMl: number, glassSizeId?: string) => {
    try {
      if (!userId) {
        console.warn('Attempted to add water intake without a valid user ID');
        return null;
      }

      // Optimistic update for better UX
      setCurrentIntake((prev) => prev + amountMl);

      await addWaterIntake(userId, amountMl, Date.now(), glassSizeId);
      await updateStreak(userId);
      
      // Invalidate cache
      const cacheKey = createCacheKey('water-intake', userId, normalizedDateKey);
      dataCache.invalidate(cacheKey);
      dataCache.invalidatePattern(`streaks:${userId}`);
      
      await loadWaterIntake();

      // Keep the home-screen widget in sync (fire and forget)
      syncWidgetData().catch(() => {});

      // Return achievement type if unlocked
      const unlocked = await checkAndUnlockAchievements(userId);
      return unlocked.length > 0 ? unlocked[unlocked.length - 1].achievementType : null;
    } catch (error) {
      console.error('Error adding water intake:', error);
      // Revert optimistic update on error
      await loadWaterIntake();
      return null;
    }
  };

  return {
    currentIntake,
    totalXP,
    loading,
    addWater: handleAddWater,
    refresh: loadWaterIntake,
  };
}

