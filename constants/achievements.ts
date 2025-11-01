import type { AchievementType } from '@/lib/db/models/Achievement';

export interface AchievementDefinition {
  type: AchievementType;
  name: string;
  description: string;
  icon: string;
  unlockCondition: string;
}

export const ACHIEVEMENTS: Record<AchievementType, AchievementDefinition> = {
  first_glass: {
    type: 'first_glass',
    name: 'First Drop',
    description: 'Logged your first glass of water',
    icon: '💧',
    unlockCondition: 'Log 1 water intake',
  },
  streak_7: {
    type: 'streak_7',
    name: 'Week Warrior',
    description: 'Maintained a 7-day streak',
    icon: '🔥',
    unlockCondition: 'Maintain 7-day streak',
  },
  streak_30: {
    type: 'streak_30',
    name: 'Month Master',
    description: 'Maintained a 30-day streak',
    icon: '⚡',
    unlockCondition: 'Maintain 30-day streak',
  },
  streak_100: {
    type: 'streak_100',
    name: 'Centurion',
    description: 'Maintained a 100-day streak',
    icon: '🏆',
    unlockCondition: 'Maintain 100-day streak',
  },
  perfect_week: {
    type: 'perfect_week',
    name: 'Perfect Week',
    description: 'Met daily goal for 7 days straight',
    icon: '✨',
    unlockCondition: 'Meet daily goal for 7 consecutive days',
  },
  perfect_month: {
    type: 'perfect_month',
    name: 'Perfect Month',
    description: 'Met daily goal for 30 days straight',
    icon: '🌟',
    unlockCondition: 'Meet daily goal for 30 consecutive days',
  },
  hydration_master: {
    type: 'hydration_master',
    name: 'Hydration Master',
    description: 'Consumed 1000 liters total',
    icon: '👑',
    unlockCondition: 'Reach 1000L total consumption',
  },
  early_bird: {
    type: 'early_bird',
    name: 'Early Bird',
    description: 'Met morning water goal before 9 AM',
    icon: '🌅',
    unlockCondition: 'Meet 30% of daily goal before 9 AM',
  },
  night_owl: {
    type: 'night_owl',
    name: 'Night Owl',
    description: 'Logged water after 10 PM',
    icon: '🦉',
    unlockCondition: 'Log water after 10 PM',
  },
  daily_goal_reached: {
    type: 'daily_goal_reached',
    name: 'Goal Achiever',
    description: 'Reached your daily water goal',
    icon: '✅',
    unlockCondition: 'Meet daily water goal',
  },
};

