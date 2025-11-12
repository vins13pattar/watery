import { getDatabase, generateId } from '../database';
import type { WaterIntake, WaterIntakeCreate } from '../types';

/**
 * Convert database row to WaterIntake object
 */
function rowToWaterIntake(row: any): WaterIntake {
  return {
    id: row.id,
    amountMl: row.amount_ml,
    timestamp: row.timestamp,
    glassSizeId: row.glass_size_id,
    userId: row.user_id,
    syncStatus: row.sync_status,
    createdAt: row.created_at,
  };
}

/**
 * Create a new water intake
 */
export async function createWaterIntake(data: WaterIntakeCreate): Promise<WaterIntake> {
  const db = await getDatabase();
  const now = Date.now();
  const id = generateId();
  const timestamp = data.timestamp ?? now;

  await db.runAsync(
    `INSERT INTO water_intakes (
      id, amount_ml, timestamp, glass_size_id, user_id, sync_status, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [
      id,
      data.amountMl,
      timestamp,
      data.glassSizeId ?? null,
      data.userId,
      'pending',
      now,
    ]
  );

  return {
    id,
    amountMl: data.amountMl,
    timestamp,
    glassSizeId: data.glassSizeId,
    userId: data.userId,
    syncStatus: 'pending',
    createdAt: now,
  };
}

/**
 * Get water intake by ID
 */
export async function getWaterIntakeById(id: string): Promise<WaterIntake | null> {
  const db = await getDatabase();
  const row = await db.getFirstAsync<any>('SELECT * FROM water_intakes WHERE id = ?', [id]);
  
  if (!row) {
    return null;
  }

  return rowToWaterIntake(row);
}

/**
 * Get water intakes for a user
 */
export async function getWaterIntakesByUserId(userId: string): Promise<WaterIntake[]> {
  const db = await getDatabase();
  const rows = await db.getAllAsync<any>(
    'SELECT * FROM water_intakes WHERE user_id = ? ORDER BY timestamp DESC',
    [userId]
  );
  return rows.map(rowToWaterIntake);
}

/**
 * Get water intakes for a user within a date range
 */
export async function getWaterIntakesByDateRange(
  userId: string,
  startDate: number,
  endDate: number
): Promise<WaterIntake[]> {
  const db = await getDatabase();
  const rows = await db.getAllAsync<any>(
    `SELECT * FROM water_intakes 
     WHERE user_id = ? AND timestamp >= ? AND timestamp <= ?
     ORDER BY timestamp DESC`,
    [userId, startDate, endDate]
  );
  return rows.map(rowToWaterIntake);
}

/**
 * Get today's water intakes for a user
 */
export async function getTodayWaterIntakes(userId: string): Promise<WaterIntake[]> {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const startOfDay = today.getTime();
  const endOfDay = startOfDay + 24 * 60 * 60 * 1000 - 1;

  return getWaterIntakesByDateRange(userId, startOfDay, endOfDay);
}

/**
 * Get total water intake for today
 */
export async function getTodayTotalIntake(userId: string): Promise<number> {
  const db = await getDatabase();
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const startOfDay = today.getTime();
  const endOfDay = startOfDay + 24 * 60 * 60 * 1000 - 1;

  const result = await db.getFirstAsync<{ total: number | null }>(
    `SELECT SUM(amount_ml) as total FROM water_intakes 
     WHERE user_id = ? AND timestamp >= ? AND timestamp <= ?`,
    [userId, startOfDay, endOfDay]
  );

  return result?.total ?? 0;
}

/**
 * Delete water intake
 */
export async function deleteWaterIntake(id: string): Promise<void> {
  const db = await getDatabase();
  await db.runAsync('DELETE FROM water_intakes WHERE id = ?', [id]);
}

/**
 * Delete all water intakes for a user
 */
export async function deleteAllWaterIntakes(userId: string): Promise<void> {
  const db = await getDatabase();
  await db.runAsync('DELETE FROM water_intakes WHERE user_id = ?', [userId]);
}

/**
 * Update sync status for water intakes
 */
export async function updateWaterIntakeSyncStatus(ids: string[], status: 'synced' | 'pending'): Promise<void> {
  if (ids.length === 0) return;

  const db = await getDatabase();
  const placeholders = ids.map(() => '?').join(',');
  
  await db.runAsync(
    `UPDATE water_intakes SET sync_status = ? WHERE id IN (${placeholders})`,
    [status, ...ids]
  );
}

