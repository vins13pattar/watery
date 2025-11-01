import type { ActivityLevel, ClimateType } from '@/lib/db/models/User';

/**
 * Calculate daily water goal in milliliters based on user attributes
 * Base formula: Weight (kg) × 30-35ml per kg
 * Activity adjustment: +500ml for moderate, +1000ml for active
 * Climate adjustment: +500ml for hot, +1000ml for very hot
 */
export function calculateDailyWaterGoal(
  weight: number,
  activityLevel: ActivityLevel,
  climate: ClimateType
): number {
  // Base calculation: weight × 33ml per kg (average)
  let baseGoal = weight * 33;

  // Activity level adjustments
  switch (activityLevel) {
    case 'moderate':
      baseGoal += 500;
      break;
    case 'active':
      baseGoal += 1000;
      break;
    case 'sedentary':
    default:
      // No additional adjustment
      break;
  }

  // Climate adjustments
  switch (climate) {
    case 'hot':
      baseGoal += 500;
      break;
    case 'very_hot':
      baseGoal += 1000;
      break;
    case 'temperate':
    default:
      // No additional adjustment
      break;
  }

  // Round to nearest 100ml
  return Math.round(baseGoal / 100) * 100;
}

/**
 * Determine climate type based on temperature
 */
export function getClimateFromTemperature(tempCelsius: number): ClimateType {
  if (tempCelsius >= 35) {
    return 'very_hot';
  } else if (tempCelsius >= 25) {
    return 'hot';
  }
  return 'temperate';
}

