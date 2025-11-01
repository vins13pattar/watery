import { database } from '@/lib/db/database';
import Achievement from '@/lib/db/models/Achievement';
import { getTotalWaterIntakeForDay, getAllWaterIntakes } from './waterService';
import { getCurrentStreak } from './streakService';
import { getDayRange, getWeekRange } from '@/lib/utils/dateUtils';
import type { AchievementType } from '@/lib/db/models/Achievement';
import User from '@/lib/db/models/User';

/**
 * Check and unlock achievements for a user
 */
export async function checkAndUnlockAchievements(userId: string): Promise<Achievement[]> {
  const user = await database.get<User>('users').find(userId);
  const unlocked: Achievement[] = [];
  
  // Check each achievement type
  const achievements = await database
    .get<Achievement>('achievements')
    .query()
    .fetch()
    .then((a) => a.filter((ach) => ach.userId === userId));
  
  const unlockedTypes = new Set(achievements.map((a) => a.achievementType));
  
  // Check first_glass
  if (!unlockedTypes.has('first_glass')) {
    const intakes = await getAllWaterIntakes(userId);
    if (intakes.length > 0) {
      const achievement = await unlockAchievement(userId, 'first_glass');
      unlocked.push(achievement);
    }
  }
  
  // Check streak achievements
  const currentStreak = await getCurrentStreak(userId);
  if (currentStreak >= 7 && !unlockedTypes.has('streak_7')) {
    unlocked.push(await unlockAchievement(userId, 'streak_7'));
  }
  if (currentStreak >= 30 && !unlockedTypes.has('streak_30')) {
    unlocked.push(await unlockAchievement(userId, 'streak_30'));
  }
  if (currentStreak >= 100 && !unlockedTypes.has('streak_100')) {
    unlocked.push(await unlockAchievement(userId, 'streak_100'));
  }
  
  // Check daily goal reached
  const todayIntake = await getTotalWaterIntakeForDay(userId);
  if (todayIntake >= user.dailyGoalMl && !unlockedTypes.has('daily_goal_reached')) {
    // Check if already unlocked today
    const todayAchievement = achievements.find(
      (a) => a.achievementType === 'daily_goal_reached' &&
      new Date(a.unlockedAt).getDate() === new Date().getDate()
    );
    
    if (!todayAchievement) {
      unlocked.push(await unlockAchievement(userId, 'daily_goal_reached'));
    }
  }
  
  return unlocked;
}

/**
 * Unlock an achievement
 */
export async function unlockAchievement(
  userId: string,
  achievementType: AchievementType
): Promise<Achievement> {
  return await database.write(async () => {
    return await database.get<Achievement>('achievements').create((achievement) => {
      achievement.userId = userId;
      achievement.achievementType = achievementType;
      achievement.unlockedAt = Date.now();
      achievement.syncStatus = 'pending';
      achievement.createdAt = new Date();
    });
  });
}

/**
 * Get all achievements for a user
 */
export async function getUserAchievements(userId: string): Promise<Achievement[]> {
  return await database
    .get<Achievement>('achievements')
    .query()
    .fetch()
    .then((a) => a.filter((ach) => ach.userId === userId));
}

