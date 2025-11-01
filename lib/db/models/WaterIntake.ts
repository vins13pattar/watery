import { Model } from '@nozbe/watermelondb';
import { field, readonly, date, relation } from '@nozbe/watermelondb/decorators';
import type { Relation } from '@nozbe/watermelondb';
import User from './User';
import type { SyncStatus } from './User';

export default class WaterIntake extends Model {
  static table = 'water_intakes';

  @field('amount_ml') amountMl: number;
  @field('timestamp') timestamp: number;
  @field('glass_size_id') glassSizeId?: string;
  @field('user_id') userId: string;
  @field('sync_status') syncStatus: SyncStatus;

  @readonly @date('created_at') createdAt: Date;

  @relation('users', 'user_id') user: Relation<User>;
}

