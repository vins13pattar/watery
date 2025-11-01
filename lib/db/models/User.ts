import { Model } from '@nozbe/watermelondb';
import { field, readonly, date } from '@nozbe/watermelondb/decorators';
import { relation } from '@nozbe/watermelondb';
import type { Relation } from '@nozbe/watermelondb';

export type ActivityLevel = 'sedentary' | 'moderate' | 'active';
export type ClimateType = 'temperate' | 'hot' | 'very_hot';
export type SyncStatus = 'synced' | 'pending';

export default class User extends Model {
  static table = 'users';

  @field('weight') weight: number;
  @field('height') height: number;
  @field('age') age: number;
  @field('activity_level') activityLevel: ActivityLevel;
  @field('climate') climate: ClimateType;
  @field('daily_goal_ml') dailyGoalMl: number;
  @field('location_latitude') locationLatitude?: number;
  @field('location_longitude') locationLongitude?: number;
  @field('sync_status') syncStatus: SyncStatus;

  @readonly @date('created_at') createdAt: Date;
  @readonly @date('updated_at') updatedAt: Date;

  static associations = {
    water_intakes: { type: 'has_many' as const, foreignKey: 'user_id' },
    achievements: { type: 'has_many' as const, foreignKey: 'user_id' },
    streaks: { type: 'has_many' as const, foreignKey: 'user_id' },
  };
}

