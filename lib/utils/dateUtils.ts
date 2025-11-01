import { startOfDay, endOfDay, startOfWeek, endOfWeek, startOfMonth, endOfMonth, isSameDay, format } from 'date-fns';

/**
 * Get start and end of current day in milliseconds
 */
export function getDayRange(date: Date = new Date()): { start: number; end: number } {
  return {
    start: startOfDay(date).getTime(),
    end: endOfDay(date).getTime(),
  };
}

/**
 * Get start and end of current week in milliseconds
 */
export function getWeekRange(date: Date = new Date()): { start: number; end: number } {
  return {
    start: startOfWeek(date, { weekStartsOn: 1 }).getTime(), // Monday
    end: endOfWeek(date, { weekStartsOn: 1 }).getTime(), // Sunday
  };
}

/**
 * Get start and end of current month in milliseconds
 */
export function getMonthRange(date: Date = new Date()): { start: number; end: number } {
  return {
    start: startOfMonth(date).getTime(),
    end: endOfMonth(date).getTime(),
  };
}

/**
 * Check if two timestamps are on the same day
 */
export function isSameDayTimestamp(ts1: number, ts2: number): boolean {
  return isSameDay(new Date(ts1), new Date(ts2));
}

/**
 * Format timestamp to readable date string
 */
export function formatDate(timestamp: number, formatStr: string = 'MMM dd, yyyy'): string {
  return format(new Date(timestamp), formatStr);
}

/**
 * Get days difference between two timestamps
 */
export function getDaysDifference(ts1: number, ts2: number): number {
  const diff = Math.abs(ts1 - ts2);
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}

