import { getUserById, updateUser } from '@/lib/db/repositories/userRepository';
import { getDatabase } from '@/lib/db/database';
import { cloudApiClient } from '@/lib/api/cloudClient';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import type { User, WaterIntake, Achievement, Streak } from '@/lib/db/types';

/**
 * Get pending items from database
 */
async function getPendingItems(userId: string) {
  const db = await getDatabase();

  // Get user
  const userRow = await db.getFirstAsync<any>('SELECT * FROM users WHERE id = ?', [userId]);
  const user = userRow ? {
    id: userRow.id,
    weight: userRow.weight,
    height: userRow.height,
    age: userRow.age,
    activityLevel: userRow.activity_level,
    climate: userRow.climate,
    dailyGoalMl: userRow.daily_goal_ml,
    locationLatitude: userRow.location_latitude,
    locationLongitude: userRow.location_longitude,
    syncStatus: userRow.sync_status,
    createdAt: userRow.created_at,
    updatedAt: userRow.updated_at,
  } as User : null;

  // Get pending intakes
  const intakeRows = await db.getAllAsync<any>(
    'SELECT * FROM water_intakes WHERE user_id = ? AND sync_status = ?',
    [userId, 'pending']
  );
  
  const intakes: WaterIntake[] = intakeRows.map(row => ({
    id: row.id,
    amountMl: row.amount_ml,
    timestamp: row.timestamp,
    glassSizeId: row.glass_size_id,
    userId: row.user_id,
    syncStatus: row.sync_status,
    createdAt: row.created_at,
  }));

  // Get pending achievements
  const achievementRows = await db.getAllAsync<any>(
    'SELECT * FROM achievements WHERE user_id = ? AND sync_status = ?',
    [userId, 'pending']
  );
  
  const achievements: Achievement[] = achievementRows.map(row => ({
    id: row.id,
    achievementType: row.achievement_type,
    userId: row.user_id,
    unlockedAt: row.unlocked_at,
    syncStatus: row.sync_status,
    createdAt: row.created_at,
  }));

  // Get pending streaks
  const streakRows = await db.getAllAsync<any>(
    'SELECT * FROM streaks WHERE user_id = ? AND sync_status = ?',
    [userId, 'pending']
  );
  
  const streaks: Streak[] = streakRows.map(row => ({
    id: row.id,
    userId: row.user_id,
    currentStreak: row.current_streak,
    longestStreak: row.longest_streak,
    lastDate: row.last_date,
    syncStatus: row.sync_status,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }));

  return { user, intakes, achievements, streaks };
}

/**
 * Mark items as synced
 */
async function markItemsAsSynced(
  userId: string,
  intakeIds: string[],
  achievementIds: string[],
  streakIds: string[]
) {
  const db = await getDatabase();

  // Update user
  await db.runAsync(
    'UPDATE users SET sync_status = ? WHERE id = ?',
    ['synced', userId]
  );

  // Update intakes
  if (intakeIds.length > 0) {
    const placeholders = intakeIds.map(() => '?').join(',');
    await db.runAsync(
      `UPDATE water_intakes SET sync_status = ? WHERE id IN (${placeholders})`,
      ['synced', ...intakeIds]
    );
  }

  // Update achievements
  if (achievementIds.length > 0) {
    const placeholders = achievementIds.map(() => '?').join(',');
    await db.runAsync(
      `UPDATE achievements SET sync_status = ? WHERE id IN (${placeholders})`,
      ['synced', ...achievementIds]
    );
  }

  // Update streaks
  if (streakIds.length > 0) {
    const placeholders = streakIds.map(() => '?').join(',');
    await db.runAsync(
      `UPDATE streaks SET sync_status = ? WHERE id IN (${placeholders})`,
      ['synced', ...streakIds]
    );
  }
}

/**
 * Push local changes to cloud
 */
export async function pushToCloud(userId: string): Promise<void> {
  if (!cloudApiClient.isConfigured()) {
    console.warn('Cloud sync not configured');
    return;
  }

  try {
    // Get all pending changes
    const { user, intakes, achievements, streaks } = await getPendingItems(userId);
    
    if (!user) return;
    
    // Push to cloud API
    await cloudApiClient.post(API_ENDPOINTS.SYNC_PUSH, {
      user,
      intakes,
      achievements,
      streaks,
    });
    
    // Mark as synced
    await markItemsAsSynced(
      userId,
      intakes.map(i => i.id),
      achievements.map(a => a.id),
      streaks.map(s => s.id)
    );
  } catch (error) {
    console.error('Error syncing to cloud:', error);
    throw error;
  }
}

/**
 * Pull changes from cloud
 */
export async function pullFromCloud(userId: string): Promise<void> {
  if (!cloudApiClient.isConfigured()) {
    console.warn('Cloud sync not configured');
    return;
  }

  try {
    const data = await cloudApiClient.get(`${API_ENDPOINTS.SYNC_PULL}?userId=${userId}`);
    // TODO: Implement merge logic with conflict resolution using syncUtils
    console.log('Pulled data from cloud:', data);
  } catch (error) {
    console.error('Error pulling from cloud:', error);
    throw error;
  }
}
