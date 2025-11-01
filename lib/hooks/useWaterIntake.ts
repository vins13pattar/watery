import { useEffect, useState } from 'react';
import { addWaterIntake, getTotalWaterIntakeForDay, getAllWaterIntakes } from '@/lib/services/waterService';
import { updateStreak } from '@/lib/services/streakService';
import { checkAndUnlockAchievements } from '@/lib/services/achievementService';
import { calculateXP } from '@/lib/utils/calculations';

export function useWaterIntake(userId: string, date: Date = new Date()) {
  const [currentIntake, setCurrentIntake] = useState(0);
  const [totalXP, setTotalXP] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadWaterIntake();
  }, [userId, date]);

  const loadWaterIntake = async () => {
    try {
      const total = await getTotalWaterIntakeForDay(userId, date);
      setCurrentIntake(total);
      
      // Calculate total XP from all intakes
      const allIntakes = await getAllWaterIntakes(userId);
      const xp = allIntakes.reduce((sum, intake) => sum + calculateXP(intake.amountMl), 0);
      setTotalXP(xp);
    } catch (error) {
      console.error('Error loading water intake:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddWater = async (amountMl: number, glassSizeId?: string) => {
    try {
      await addWaterIntake(userId, amountMl, Date.now(), glassSizeId);
      await updateStreak(userId);
      await loadWaterIntake();
      // Return achievement type if unlocked
      const unlocked = await checkAndUnlockAchievements(userId);
      return unlocked.length > 0 ? unlocked[unlocked.length - 1].achievementType : null;
    } catch (error) {
      console.error('Error adding water intake:', error);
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

