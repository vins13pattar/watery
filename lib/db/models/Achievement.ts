import { Model } from '@nozbe/watermelondb';
import { field, readonly, date, relation } from '@nozbe/watermelondb/decorators';
import type { Relation } from '@nozbe/watermelondb';
import User from './User';
import type { SyncStatus } from './User';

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

export default class Achievement extends Model {
  static table = 'achievements';

  @field('achievement_type') achievementType: AchievementType;
  @field('user_id') userId: string;
  @field('unlocked_at') unlockedAt: number;
  @field('sync_status') syncStatus: SyncStatus;

  @readonly @date('created_at') createdAt: Date;

  @relation('users', 'user_id') user: Relation<User>;
}

