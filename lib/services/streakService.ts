import { database } from '@/lib/db/database';
import Streak from '@/lib/db/models/Streak';
import { getDayRange, isSameDayTimestamp } from '@/lib/utils/dateUtils';
import { getTotalWaterIntakeForDay } from './waterService';
import User from '@/lib/db/models/User';

/**
 * Get or create streak record for user
 */
export async function getOrCreateStreak(userId: string): Promise<Streak> {
  const streaks = await database
    .get<Streak>('streaks')
    .query()
    .fetch()
    .then((s) => s.filter((streak) => streak.userId === userId));
  
  if (streaks.length > 0) {
    return streaks[0];
  }

  return await database.write(async () => {
    return await database.get<Streak>('streaks').create((streak) => {
      streak.userId = userId;
      streak.currentStreak = 0;
      streak.longestStreak = 0;
      streak.lastDate = 0;
      streak.syncStatus = 'pending';
      streak.createdAt = new Date();
      streak.updatedAt = new Date();
    });
  });
}

/**
 * Update streak based on today's water intake
 */
export async function updateStreak(userId: string): Promise<Streak> {
  const streak = await getOrCreateStreak(userId);
  const user = await database.get<User>('users').find(userId);
  const today = new Date();
  const todayRange = getDayRange(today);
  const todayIntake = await getTotalWaterIntakeForDay(userId, today);
  const goalMet = todayIntake >= user.dailyGoalMl;
  
  const lastDate = new Date(streak.lastDate);
  const daysSinceLastDate = Math.floor(
    (today.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24)
  );

  return await database.write(async () => {
    await streak.update((s) => {
      if (goalMet) {
        if (daysSinceLastDate === 0) {
          // Same day, streak continues
          // Do nothing, streak already counted
        } else if (daysSinceLastDate === 1) {
          // Consecutive day, increment streak
          s.currentStreak += 1;
        } else {
          // Streak broken, reset to 1
          s.currentStreak = 1;
        }
        
        s.lastDate = today.getTime();
        s.longestStreak = Math.max(s.currentStreak, s.longestStreak);
      } else if (daysSinceLastDate > 1) {
        // Goal not met and more than 1 day passed, reset streak
        s.currentStreak = 0;
      }
      
      s.syncStatus = 'pending';
      s.updatedAt = new Date();
    });
    
    return streak;
  });
}

/**
 * Get current streak
 */
export async function getCurrentStreak(userId: string): Promise<number> {
  const streak = await getOrCreateStreak(userId);
  return streak.currentStreak;
}

