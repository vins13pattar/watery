import { getDatabase, generateId } from '../database';
import type { Streak, StreakCreate, StreakUpdate } from '../types';

/**
 * Convert database row to Streak object
 */
function rowToStreak(row: any): Streak {
  return {
    id: row.id,
    userId: row.user_id,
    currentStreak: row.current_streak,
    longestStreak: row.longest_streak,
    lastDate: row.last_date,
    syncStatus: row.sync_status,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

/**
 * Create a new streak record
 */
export async function createStreak(data: StreakCreate): Promise<Streak> {
  const db = await getDatabase();
  const now = Date.now();
  const id = generateId();

  await db.runAsync(
    `INSERT INTO streaks (
      id, user_id, current_streak, longest_streak, last_date, sync_status, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      id,
      data.userId,
      data.currentStreak ?? 0,
      data.longestStreak ?? 0,
      data.lastDate ?? now,
      'pending',
      now,
      now,
    ]
  );

  return {
    id,
    userId: data.userId,
    currentStreak: data.currentStreak ?? 0,
    longestStreak: data.longestStreak ?? 0,
    lastDate: data.lastDate ?? now,
    syncStatus: 'pending',
    createdAt: now,
    updatedAt: now,
  };
}

/**
 * Get streak by ID
 */
export async function getStreakById(id: string): Promise<Streak | null> {
  const db = await getDatabase();
  const row = await db.getFirstAsync<any>('SELECT * FROM streaks WHERE id = ?', [id]);
  
  if (!row) {
    return null;
  }

  return rowToStreak(row);
}

/**
 * Get streak by user ID
 */
export async function getStreakByUserId(userId: string): Promise<Streak | null> {
  const db = await getDatabase();
  const row = await db.getFirstAsync<any>(
    'SELECT * FROM streaks WHERE user_id = ? ORDER BY created_at DESC LIMIT 1',
    [userId]
  );
  
  if (!row) {
    return null;
  }

  return rowToStreak(row);
}

/**
 * Update streak
 */
export async function updateStreak(id: string, data: StreakUpdate): Promise<Streak | null> {
  const db = await getDatabase();
  const now = Date.now();

  const updates: string[] = [];
  const values: any[] = [];

  if (data.currentStreak !== undefined) {
    updates.push('current_streak = ?');
    values.push(data.currentStreak);
  }
  if (data.longestStreak !== undefined) {
    updates.push('longest_streak = ?');
    values.push(data.longestStreak);
  }
  if (data.lastDate !== undefined) {
    updates.push('last_date = ?');
    values.push(data.lastDate);
  }
  if (data.syncStatus !== undefined) {
    updates.push('sync_status = ?');
    values.push(data.syncStatus);
  }

  if (updates.length === 0) {
    return getStreakById(id);
  }

  updates.push('updated_at = ?');
  values.push(now);
  values.push(id);

  await db.runAsync(
    `UPDATE streaks SET ${updates.join(', ')} WHERE id = ?`,
    values
  );

  return getStreakById(id);
}

/**
 * Get or create streak for user
 */
export async function getOrCreateStreak(userId: string): Promise<Streak> {
  const existing = await getStreakByUserId(userId);
  
  if (existing) {
    return existing;
  }

  // Verify user exists before creating streak (foreign key constraint)
  const { getUserById } = await import('./userRepository');
  const user = await getUserById(userId);
  
  if (!user) {
    throw new Error(`Cannot create streak: User with id ${userId} does not exist`);
  }

  return createStreak({ userId });
}

/**
 * Delete streak
 */
export async function deleteStreak(id: string): Promise<void> {
  const db = await getDatabase();
  await db.runAsync('DELETE FROM streaks WHERE id = ?', [id]);
}

/**
 * Delete all streaks for a user
 */
export async function deleteAllStreaks(userId: string): Promise<void> {
  const db = await getDatabase();
  await db.runAsync('DELETE FROM streaks WHERE user_id = ?', [userId]);
}

