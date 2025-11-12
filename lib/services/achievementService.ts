import { 
  createAchievement, 
  getAchievementsByUserId, 
  hasAchievement 
} from '@/lib/db/repositories/achievementRepository';
import { getUserById } from '@/lib/db/repositories/userRepository';
import { getTotalWaterIntakeForDay, getAllWaterIntakes } from './waterService';
import { getCurrentStreak } from './streakService';
import type { Achievement, AchievementType } from '@/lib/db/types';

/**
 * Check and unlock achievements for a user
 */
export async function checkAndUnlockAchievements(userId: string): Promise<Achievement[]> {
  const user = await getUserById(userId);
  if (!user) {
    throw new Error('User not found');
  }

  const unlocked: Achievement[] = [];
  
  // Check each achievement type
  const achievements = await getAchievementsByUserId(userId);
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
  // Check if already unlocked
  const alreadyHas = await hasAchievement(userId, achievementType);
  if (alreadyHas) {
    // Return existing achievement
    const achievements = await getAchievementsByUserId(userId);
    const existing = achievements.find(a => a.achievementType === achievementType);
    if (existing) return existing;
  }

  return await createAchievement({
    userId,
    achievementType,
    unlockedAt: Date.now(),
  });
}

/**
 * Get all achievements for a user
 */
export async function getUserAchievements(userId: string): Promise<Achievement[]> {
  return await getAchievementsByUserId(userId);
}
