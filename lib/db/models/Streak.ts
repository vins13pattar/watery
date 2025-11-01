import { Model } from '@nozbe/watermelondb';
import { field, readonly, date, relation } from '@nozbe/watermelondb/decorators';
import type { Relation } from '@nozbe/watermelondb';
import User from './User';
import type { SyncStatus } from './User';

export default class Streak extends Model {
  static table = 'streaks';

  @field('user_id') userId: string;
  @field('current_streak') currentStreak: number;
  @field('longest_streak') longestStreak: number;
  @field('last_date') lastDate: number;
  @field('sync_status') syncStatus: SyncStatus;

  @readonly @date('created_at') createdAt: Date;
  @readonly @date('updated_at') updatedAt: Date;

  @relation('users', 'user_id') user: Relation<User>;
}

