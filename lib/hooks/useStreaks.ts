import { useEffect, useState } from 'react';
import { getOrCreateStreak, updateStreak } from '@/lib/services/streakService';

export function useStreaks(userId: string) {
  const [currentStreak, setCurrentStreak] = useState(0);
  const [longestStreak, setLongestStreak] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStreaks();
  }, [userId]);

  const loadStreaks = async () => {
    try {
      const streak = await getOrCreateStreak(userId);
      setCurrentStreak(streak.currentStreak);
      setLongestStreak(streak.longestStreak);
    } catch (error) {
      console.error('Error loading streaks:', error);
    } finally {
      setLoading(false);
    }
  };

  const refresh = async () => {
    await updateStreak(userId);
    await loadStreaks();
  };

  return {
    currentStreak,
    longestStreak,
    loading,
    refresh,
  };
}

