import { useEffect, useState } from 'react';
import { getUserAchievements, checkAndUnlockAchievements } from '@/lib/services/achievementService';
import Achievement from '@/lib/db/models/Achievement';
import type { AchievementType } from '@/lib/db/models/Achievement';

export function useAchievements(userId: string) {
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [loading, setLoading] = useState(true);
  const [newAchievement, setNewAchievement] = useState<AchievementType | null>(null);

  useEffect(() => {
    loadAchievements();
  }, [userId]);

  const loadAchievements = async () => {
    try {
      const userAchievements = await getUserAchievements(userId);
      setAchievements(userAchievements);
    } catch (error) {
      console.error('Error loading achievements:', error);
    } finally {
      setLoading(false);
    }
  };

  const checkAchievements = async () => {
    try {
      const unlocked = await checkAndUnlockAchievements(userId);
      if (unlocked.length > 0) {
        const latest = unlocked[unlocked.length - 1];
        setNewAchievement(latest.achievementType);
        await loadAchievements();
        return latest.achievementType;
      }
    } catch (error) {
      console.error('Error checking achievements:', error);
    }
    return null;
  };

  const clearNewAchievement = () => {
    setNewAchievement(null);
  };

  return {
    achievements,
    loading,
    newAchievement,
    checkAchievements,
    refresh: loadAchievements,
    clearNewAchievement,
  };
}

