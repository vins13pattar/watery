/**
 * Validate email format
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validate weight (in kg)
 */
export function isValidWeight(weight: number): boolean {
  return weight >= 20 && weight <= 300;
}

/**
 * Validate height (in cm)
 */
export function isValidHeight(height: number): boolean {
  return height >= 100 && height <= 250;
}

/**
 * Validate age
 */
export function isValidAge(age: number): boolean {
  return age >= 1 && age <= 120;
}

/**
 * Validate water amount (in ml)
 */
export function isValidWaterAmount(amount: number): boolean {
  return amount > 0 && amount <= 10000;
}

/**
 * Validate time format (HH:mm)
 */
export function isValidTimeFormat(time: string): boolean {
  const timeRegex = /^([0-1][0-9]|2[0-3]):[0-5][0-9]$/;
  return timeRegex.test(time);
}

/**
 * Validate activity level
 */
export function isValidActivityLevel(level: string): boolean {
  return ['sedentary', 'moderate', 'active'].includes(level);
}

/**
 * Validate climate type
 */
export function isValidClimate(climate: string): boolean {
  return ['temperate', 'hot', 'very_hot'].includes(climate);
}

