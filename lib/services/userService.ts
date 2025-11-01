import { database } from '@/lib/db/database';
import User from '@/lib/db/models/User';
import { calculateDailyWaterGoal } from '@/constants/waterGoals';
import { config } from '@/constants/config';
import type { ActivityLevel, ClimateType } from '@/lib/db/models/User';

/**
 * Get or create the current user
 */
export async function getOrCreateUser(): Promise<User> {
  const users = await database.get<User>('users').query().fetch();
  
  if (users.length > 0) {
    return users[0];
  }

  // Create default user
  return await database.write(async () => {
    return await database.get<User>('users').create((user) => {
      user.weight = config.defaultWeight;
      user.height = config.defaultHeight;
      user.age = config.defaultAge;
      user.activityLevel = config.defaultActivityLevel;
      user.climate = config.defaultClimate;
      user.dailyGoalMl = calculateDailyWaterGoal(
        config.defaultWeight,
        config.defaultActivityLevel,
        config.defaultClimate
      );
      user.syncStatus = 'pending';
      user.createdAt = new Date();
      user.updatedAt = new Date();
    });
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
  const user = await database.get<User>('users').find(userId);
  
  await database.write(async () => {
    await user.update((u) => {
      if (updates.weight !== undefined) u.weight = updates.weight;
      if (updates.height !== undefined) u.height = updates.height;
      if (updates.age !== undefined) u.age = updates.age;
      if (updates.activityLevel !== undefined) u.activityLevel = updates.activityLevel;
      if (updates.climate !== undefined) u.climate = updates.climate;
      if (updates.locationLatitude !== undefined) u.locationLatitude = updates.locationLatitude;
      if (updates.locationLongitude !== undefined) u.locationLongitude = updates.locationLongitude;
      
      // If dailyGoalMl is explicitly set, use it (manual override)
      if (updates.dailyGoalMl !== undefined) {
        u.dailyGoalMl = updates.dailyGoalMl;
      } else if (
        // Otherwise recalculate if relevant attributes changed
        updates.weight !== undefined ||
        updates.activityLevel !== undefined ||
        updates.climate !== undefined
      ) {
        u.dailyGoalMl = calculateDailyWaterGoal(
          updates.weight ?? u.weight,
          updates.activityLevel ?? u.activityLevel,
          updates.climate ?? u.climate
        );
      }
      
      u.syncStatus = 'pending';
      u.updatedAt = new Date();
    });
  });
}

/**
 * Get user by ID
 */
export async function getUser(userId: string): Promise<User | null> {
  try {
    return await database.get<User>('users').find(userId);
  } catch (error) {
    return null;
  }
}

