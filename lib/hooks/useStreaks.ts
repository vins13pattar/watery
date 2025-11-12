import { useCallback, useEffect, useState } from 'react';
import { getOrCreateStreak, updateStreak } from '@/lib/services/streakService';
import { dataCache, createCacheKey } from '@/lib/utils/cache';

export function useStreaks(userId?: string | null) {
  const [currentStreak, setCurrentStreak] = useState(0);
  const [longestStreak, setLongestStreak] = useState(0);
  const [loading, setLoading] = useState(true);

  const loadStreaks = useCallback(async () => {
    if (!userId) {
      setCurrentStreak(0);
      setLongestStreak(0);
      setLoading(false);
      return;
    }

    try {
      // Check cache first
      const cacheKey = createCacheKey('streaks', userId);
      const cached = dataCache.get<{ current: number; longest: number }>(cacheKey);
      
      if (cached) {
        setCurrentStreak(cached.current);
        setLongestStreak(cached.longest);
        setLoading(false);
        return;
      }

      setLoading(true);
      const streak = await getOrCreateStreak(userId);
      setCurrentStreak(streak.currentStreak);
      setLongestStreak(streak.longestStreak);
      
      // Cache for 1 minute
      dataCache.set(cacheKey, { 
        current: streak.currentStreak, 
        longest: streak.longestStreak 
      }, 60000);
    } catch (error) {
      console.error('Error loading streaks:', error);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    loadStreaks();
  }, [loadStreaks]);

  const refresh = useCallback(async () => {
    if (!userId) {
      return;
    }

    // Invalidate cache
    const cacheKey = createCacheKey('streaks', userId);
    dataCache.invalidate(cacheKey);

    await updateStreak(userId);
    await loadStreaks();
  }, [loadStreaks, userId]);

  return {
    currentStreak,
    longestStreak,
    loading,
    refresh,
  };
}

