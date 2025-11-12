import { 
  createWaterIntake, 
  getWaterIntakesByDateRange, 
  getWaterIntakesByUserId,
  deleteWaterIntake as deleteWaterIntakeRepo,
  getTodayTotalIntake
} from '@/lib/db/repositories/waterIntakeRepository';
import { getDayRange } from '@/lib/utils/dateUtils';
import type { WaterIntake } from '@/lib/db/types';

/**
 * Add water intake
 */
export async function addWaterIntake(
  userId: string,
  amountMl: number,
  timestamp?: number,
  glassSizeId?: string
): Promise<WaterIntake> {
  return await createWaterIntake({
    userId,
    amountMl,
    timestamp,
    glassSizeId,
  });
}

/**
 * Get water intake for a specific day
 */
export async function getWaterIntakeForDay(
  userId: string,
  date: Date = new Date()
): Promise<WaterIntake[]> {
  const { start, end } = getDayRange(date);
  return await getWaterIntakesByDateRange(userId, start, end);
}

/**
 * Get total water intake for a day
 */
export async function getTotalWaterIntakeForDay(
  userId: string,
  date: Date = new Date()
): Promise<number> {
  // If it's today, use the optimized query
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  if (date.getTime() === today.getTime()) {
    return await getTodayTotalIntake(userId);
  }

  // Otherwise calculate from intakes
  const intakes = await getWaterIntakeForDay(userId, date);
  return intakes.reduce((total, intake) => total + intake.amountMl, 0);
}

/**
 * Get water intake for a date range
 */
export async function getWaterIntakeForRange(
  userId: string,
  startTimestamp: number,
  endTimestamp: number
): Promise<WaterIntake[]> {
  return await getWaterIntakesByDateRange(userId, startTimestamp, endTimestamp);
}

/**
 * Delete water intake
 */
export async function deleteWaterIntake(intakeId: string): Promise<void> {
  await deleteWaterIntakeRepo(intakeId);
}

/**
 * Get all water intakes for user
 */
export async function getAllWaterIntakes(userId: string): Promise<WaterIntake[]> {
  return await getWaterIntakesByUserId(userId);
}
