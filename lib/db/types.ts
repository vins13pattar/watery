// Common types
export type SyncStatus = 'synced' | 'pending';

// User types
export type ActivityLevel = 'sedentary' | 'moderate' | 'active';
export type ClimateType = 'temperate' | 'hot' | 'very_hot';

export interface User {
  id: string;
  weight: number;
  height: number;
  age: number;
  activityLevel: ActivityLevel;
  climate: ClimateType;
  dailyGoalMl: number;
  locationLatitude?: number;
  locationLongitude?: number;
  syncStatus: SyncStatus;
  createdAt: number;
  updatedAt: number;
}

export interface UserCreate {
  weight: number;
  height: number;
  age: number;
  activityLevel: ActivityLevel;
  climate: ClimateType;
  dailyGoalMl: number;
  locationLatitude?: number;
  locationLongitude?: number;
}

export interface UserUpdate {
  weight?: number;
  height?: number;
  age?: number;
  activityLevel?: ActivityLevel;
  climate?: ClimateType;
  dailyGoalMl?: number;
  locationLatitude?: number;
  locationLongitude?: number;
  syncStatus?: SyncStatus;
}

// WaterIntake types
export interface WaterIntake {
  id: string;
  amountMl: number;
  timestamp: number;
  glassSizeId?: string;
  userId: string;
  syncStatus: SyncStatus;
  createdAt: number;
}

export interface WaterIntakeCreate {
  amountMl: number;
  timestamp?: number;
  glassSizeId?: string;
  userId: string;
}

// Achievement types
export type AchievementType =
  | 'streak_7'
  | 'streak_30'
  | 'streak_100'
  | 'perfect_week'
  | 'perfect_month'
  | 'hydration_master'
  | 'early_bird'
  | 'night_owl'
  | 'first_glass'
  | 'daily_goal_reached';

export interface Achievement {
  id: string;
  achievementType: AchievementType;
  userId: string;
  unlockedAt: number;
  syncStatus: SyncStatus;
  createdAt: number;
}

export interface AchievementCreate {
  achievementType: AchievementType;
  userId: string;
  unlockedAt?: number;
}

// Streak types
export interface Streak {
  id: string;
  userId: string;
  currentStreak: number;
  longestStreak: number;
  lastDate: number;
  syncStatus: SyncStatus;
  createdAt: number;
  updatedAt: number;
}

export interface StreakCreate {
  userId: string;
  currentStreak?: number;
  longestStreak?: number;
  lastDate?: number;
}

export interface StreakUpdate {
  currentStreak?: number;
  longestStreak?: number;
  lastDate?: number;
  syncStatus?: SyncStatus;
}

