/**
 * Calculate percentage from current and total values
 */
export function calculatePercentage(current: number, total: number): number {
  if (total === 0) return 0;
  return Math.min(100, Math.max(0, Math.round((current / total) * 100)));
}

/**
 * Format milliliters to liters
 */
export function mlToLiters(ml: number): number {
  return ml / 1000;
}

/**
 * Format milliliters to readable string
 */
export function formatWaterAmount(ml: number): string {
  if (ml >= 1000) {
    return `${(ml / 1000).toFixed(1)}L`;
  }
  return `${ml}ml`;
}

/**
 * Calculate experience points for water intake
 * Base: 1 XP per 100ml
 */
export function calculateXP(amountMl: number): number {
  return Math.floor(amountMl / 100);
}

/**
 * Calculate level from total XP
 * Level formula: sqrt(XP / 100)
 */
export function calculateLevel(totalXP: number): number {
  return Math.floor(Math.sqrt(totalXP / 100)) + 1;
}

/**
 * Calculate XP needed for next level
 */
export function getXPForNextLevel(currentLevel: number): number {
  return Math.pow(currentLevel, 2) * 100;
}

/**
 * Calculate XP progress to next level
 */
export function getXPProgress(currentXP: number, currentLevel: number): number {
  const xpForCurrentLevel = getXPForNextLevel(currentLevel - 1);
  const xpForNextLevel = getXPForNextLevel(currentLevel);
  const xpInCurrentLevel = currentXP - xpForCurrentLevel;
  const xpNeeded = xpForNextLevel - xpForCurrentLevel;
  
  return calculatePercentage(xpInCurrentLevel, xpNeeded);
}

