import { database } from '@/lib/db/database';
import WaterIntake from '@/lib/db/models/WaterIntake';
import { getDayRange } from '@/lib/utils/dateUtils';

/**
 * Add water intake
 */
export async function addWaterIntake(
  userId: string,
  amountMl: number,
  timestamp?: number,
  glassSizeId?: string
): Promise<WaterIntake> {
  return await database.write(async () => {
    return await database.get<WaterIntake>('water_intakes').create((intake) => {
      intake.userId = userId;
      intake.amountMl = amountMl;
      intake.timestamp = timestamp ?? Date.now();
      intake.glassSizeId = glassSizeId;
      intake.syncStatus = 'pending';
      intake.createdAt = new Date();
    });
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
  
  const allIntakes = await database
    .get<WaterIntake>('water_intakes')
    .query()
    .fetch();
  
  return allIntakes.filter(
    (intake) =>
      intake.userId === userId &&
      intake.timestamp >= start &&
      intake.timestamp <= end
  );
}

/**
 * Get total water intake for a day
 */
export async function getTotalWaterIntakeForDay(
  userId: string,
  date: Date = new Date()
): Promise<number> {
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
  const intakes = await database
    .get<WaterIntake>('water_intakes')
    .query()
    .fetch();
  
  return intakes.filter(
    (intake) =>
      intake.userId === userId &&
      intake.timestamp >= startTimestamp &&
      intake.timestamp <= endTimestamp
  );
}

/**
 * Delete water intake
 */
export async function deleteWaterIntake(intakeId: string): Promise<void> {
  const intake = await database.get<WaterIntake>('water_intakes').find(intakeId);
  
  await database.write(async () => {
    await intake.markAsDeleted();
  });
}

/**
 * Get all water intakes for user
 */
export async function getAllWaterIntakes(userId: string): Promise<WaterIntake[]> {
  return await database
    .get<WaterIntake>('water_intakes')
    .query()
    .fetch()
    .then((intakes) => intakes.filter((intake) => intake.userId === userId));
}

