import { 
  getOrCreateStreak as getOrCreateStreakRepo, 
  updateStreak as updateStreakRepo 
} from '@/lib/db/repositories/streakRepository';
import { getUserById } from '@/lib/db/repositories/userRepository';
import { getDayRange } from '@/lib/utils/dateUtils';
import { getTotalWaterIntakeForDay } from './waterService';
import type { Streak } from '@/lib/db/types';

/**
 * Get or create streak record for user
 */
export async function getOrCreateStreak(userId: string): Promise<Streak> {
  return await getOrCreateStreakRepo(userId);
}

/**
 * Update streak based on today's water intake
 */
export async function updateStreak(userId: string): Promise<Streak> {
  const streak = await getOrCreateStreakRepo(userId);
  const user = await getUserById(userId);
  
  if (!user) {
    throw new Error('User not found');
  }

  const today = new Date();
  const todayIntake = await getTotalWaterIntakeForDay(userId, today);
  const goalMet = todayIntake >= user.dailyGoalMl;
  
  const lastDate = new Date(streak.lastDate);
  const daysSinceLastDate = Math.floor(
    (today.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24)
  );

  let newCurrentStreak = streak.currentStreak;
  let newLongestStreak = streak.longestStreak;
  let newLastDate = streak.lastDate;

  if (goalMet) {
    if (daysSinceLastDate === 0) {
      // Same day, streak continues
      // Do nothing, streak already counted
    } else if (daysSinceLastDate === 1) {
      // Consecutive day, increment streak
      newCurrentStreak += 1;
    } else {
      // Streak broken, reset to 1
      newCurrentStreak = 1;
    }
    
    newLastDate = today.getTime();
    newLongestStreak = Math.max(newCurrentStreak, newLongestStreak);
  } else if (daysSinceLastDate > 1) {
    // Goal not met and more than 1 day passed, reset streak
    newCurrentStreak = 0;
  }

  const updated = await updateStreakRepo(streak.id, {
    currentStreak: newCurrentStreak,
    longestStreak: newLongestStreak,
    lastDate: newLastDate,
    syncStatus: 'pending',
  });

  return updated || streak;
}

/**
 * Get current streak
 */
export async function getCurrentStreak(userId: string): Promise<number> {
  const streak = await getOrCreateStreakRepo(userId);
  return streak.currentStreak;
}
