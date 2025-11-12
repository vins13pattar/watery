import { getDatabase, generateId } from '../database';
import type { User, UserCreate, UserUpdate } from '../types';

/**
 * Convert database row to User object (snake_case to camelCase)
 */
function rowToUser(row: any): User {
  return {
    id: row.id,
    weight: row.weight,
    height: row.height,
    age: row.age,
    activityLevel: row.activity_level,
    climate: row.climate,
    dailyGoalMl: row.daily_goal_ml,
    locationLatitude: row.location_latitude,
    locationLongitude: row.location_longitude,
    syncStatus: row.sync_status,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

/**
 * Create a new user
 */
export async function createUser(data: UserCreate): Promise<User> {
  const db = await getDatabase();
  const now = Date.now();
  const id = generateId();

  await db.runAsync(
    `INSERT INTO users (
      id, weight, height, age, activity_level, climate, daily_goal_ml,
      location_latitude, location_longitude, sync_status, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      id,
      data.weight,
      data.height,
      data.age,
      data.activityLevel,
      data.climate,
      data.dailyGoalMl,
      data.locationLatitude ?? null,
      data.locationLongitude ?? null,
      'pending',
      now,
      now,
    ]
  );

  return {
    id,
    ...data,
    syncStatus: 'pending',
    createdAt: now,
    updatedAt: now,
  };
}

/**
 * Get user by ID
 */
export async function getUserById(id: string): Promise<User | null> {
  const db = await getDatabase();
  const row = await db.getFirstAsync<any>('SELECT * FROM users WHERE id = ?', [id]);
  
  if (!row) {
    return null;
  }

  return rowToUser(row);
}

/**
 * Get the first user (for single-user app)
 */
export async function getFirstUser(): Promise<User | null> {
  const db = await getDatabase();
  const row = await db.getFirstAsync<any>('SELECT * FROM users ORDER BY created_at ASC LIMIT 1');
  
  if (!row) {
    return null;
  }

  return rowToUser(row);
}

/**
 * Update user
 */
export async function updateUser(id: string, data: UserUpdate): Promise<User | null> {
  const db = await getDatabase();
  const now = Date.now();

  const updates: string[] = [];
  const values: any[] = [];

  if (data.weight !== undefined) {
    updates.push('weight = ?');
    values.push(data.weight);
  }
  if (data.height !== undefined) {
    updates.push('height = ?');
    values.push(data.height);
  }
  if (data.age !== undefined) {
    updates.push('age = ?');
    values.push(data.age);
  }
  if (data.activityLevel !== undefined) {
    updates.push('activity_level = ?');
    values.push(data.activityLevel);
  }
  if (data.climate !== undefined) {
    updates.push('climate = ?');
    values.push(data.climate);
  }
  if (data.dailyGoalMl !== undefined) {
    updates.push('daily_goal_ml = ?');
    values.push(data.dailyGoalMl);
  }
  if (data.locationLatitude !== undefined) {
    updates.push('location_latitude = ?');
    values.push(data.locationLatitude);
  }
  if (data.locationLongitude !== undefined) {
    updates.push('location_longitude = ?');
    values.push(data.locationLongitude);
  }
  if (data.syncStatus !== undefined) {
    updates.push('sync_status = ?');
    values.push(data.syncStatus);
  }

  if (updates.length === 0) {
    return getUserById(id);
  }

  updates.push('updated_at = ?');
  values.push(now);
  values.push(id);

  await db.runAsync(
    `UPDATE users SET ${updates.join(', ')} WHERE id = ?`,
    values
  );

  return getUserById(id);
}

/**
 * Delete user
 */
export async function deleteUser(id: string): Promise<void> {
  const db = await getDatabase();
  await db.runAsync('DELETE FROM users WHERE id = ?', [id]);
}

/**
 * Get all users
 */
export async function getAllUsers(): Promise<User[]> {
  const db = await getDatabase();
  const rows = await db.getAllAsync<any>('SELECT * FROM users ORDER BY created_at DESC');
  return rows.map(rowToUser);
}

