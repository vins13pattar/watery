import { getDatabase, generateId } from '../database';
import type { Achievement, AchievementCreate, AchievementType } from '../types';

/**
 * Convert database row to Achievement object
 */
function rowToAchievement(row: any): Achievement {
  return {
    id: row.id,
    achievementType: row.achievement_type,
    userId: row.user_id,
    unlockedAt: row.unlocked_at,
    syncStatus: row.sync_status,
    createdAt: row.created_at,
  };
}

/**
 * Create a new achievement
 */
export async function createAchievement(data: AchievementCreate): Promise<Achievement> {
  const db = await getDatabase();
  const now = Date.now();
  const id = generateId();
  const unlockedAt = data.unlockedAt ?? now;

  await db.runAsync(
    `INSERT INTO achievements (
      id, achievement_type, user_id, unlocked_at, sync_status, created_at
    ) VALUES (?, ?, ?, ?, ?, ?)`,
    [
      id,
      data.achievementType,
      data.userId,
      unlockedAt,
      'pending',
      now,
    ]
  );

  return {
    id,
    achievementType: data.achievementType,
    userId: data.userId,
    unlockedAt,
    syncStatus: 'pending',
    createdAt: now,
  };
}

/**
 * Get achievement by ID
 */
export async function getAchievementById(id: string): Promise<Achievement | null> {
  const db = await getDatabase();
  const row = await db.getFirstAsync<any>('SELECT * FROM achievements WHERE id = ?', [id]);
  
  if (!row) {
    return null;
  }

  return rowToAchievement(row);
}

/**
 * Get all achievements for a user
 */
export async function getAchievementsByUserId(userId: string): Promise<Achievement[]> {
  const db = await getDatabase();
  const rows = await db.getAllAsync<any>(
    'SELECT * FROM achievements WHERE user_id = ? ORDER BY unlocked_at DESC',
    [userId]
  );
  return rows.map(rowToAchievement);
}

/**
 * Check if user has a specific achievement
 */
export async function hasAchievement(userId: string, achievementType: AchievementType): Promise<boolean> {
  const db = await getDatabase();
  const row = await db.getFirstAsync<{ count: number }>(
    'SELECT COUNT(*) as count FROM achievements WHERE user_id = ? AND achievement_type = ?',
    [userId, achievementType]
  );
  
  return (row?.count ?? 0) > 0;
}

/**
 * Get unlocked achievement types for a user
 */
export async function getUnlockedAchievementTypes(userId: string): Promise<AchievementType[]> {
  const db = await getDatabase();
  const rows = await db.getAllAsync<{ achievement_type: AchievementType }>(
    'SELECT achievement_type FROM achievements WHERE user_id = ? ORDER BY unlocked_at DESC',
    [userId]
  );
  return rows.map(row => row.achievement_type);
}

/**
 * Delete achievement
 */
export async function deleteAchievement(id: string): Promise<void> {
  const db = await getDatabase();
  await db.runAsync('DELETE FROM achievements WHERE id = ?', [id]);
}

/**
 * Delete all achievements for a user
 */
export async function deleteAllAchievements(userId: string): Promise<void> {
  const db = await getDatabase();
  await db.runAsync('DELETE FROM achievements WHERE user_id = ?', [userId]);
}

