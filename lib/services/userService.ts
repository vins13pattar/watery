import { createUser, getFirstUser, getUserById, updateUser as updateUserRepo } from '@/lib/db/repositories/userRepository';
import { calculateDailyWaterGoal } from '@/constants/waterGoals';
import { config } from '@/constants/config';
import type { User, ActivityLevel, ClimateType } from '@/lib/db/types';

/**
 * Get or create the current user
 */
export async function getOrCreateUser(): Promise<User> {
  const user = await getFirstUser();
  
  if (user) {
    return user;
  }

  // Create default user
  return await createUser({
    weight: config.defaultWeight,
    height: config.defaultHeight,
    age: config.defaultAge,
    activityLevel: config.defaultActivityLevel,
    climate: config.defaultClimate,
    dailyGoalMl: calculateDailyWaterGoal(
      config.defaultWeight,
      config.defaultActivityLevel,
      config.defaultClimate
    ),
  });
}

/**
 * Update user profile
 */
export async function updateUser(
  userId: string,
  updates: {
    weight?: number;
    height?: number;
    age?: number;
    activityLevel?: ActivityLevel;
    climate?: ClimateType;
    locationLatitude?: number;
    locationLongitude?: number;
    dailyGoalMl?: number; // Allow manual goal override
  }
): Promise<void> {
  const user = await getUserById(userId);
  
  if (!user) {
    throw new Error('User not found');
  }

  const updatedData: any = { ...updates };

  // If dailyGoalMl is not explicitly set, recalculate if relevant attributes changed
  if (
    updates.dailyGoalMl === undefined &&
    (updates.weight !== undefined ||
      updates.activityLevel !== undefined ||
      updates.climate !== undefined)
  ) {
    updatedData.dailyGoalMl = calculateDailyWaterGoal(
      updates.weight ?? user.weight,
      updates.activityLevel ?? user.activityLevel,
      updates.climate ?? user.climate
    );
  }

  updatedData.syncStatus = 'pending';

  await updateUserRepo(userId, updatedData);
}

/**
 * Get user by ID
 */
export async function getUser(userId: string): Promise<User | null> {
  try {
    return await getUserById(userId);
  } catch (error) {
    return null;
  }
}
