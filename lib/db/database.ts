import { Database } from '@nozbe/watermelondb';
import SQLiteAdapter from '@nozbe/watermelondb/adapters/sqlite';

import { schema } from './schema';
import { migrations } from './migrations';
import User from './models/User';
import WaterIntake from './models/WaterIntake';
import Achievement from './models/Achievement';
import Streak from './models/Streak';

const adapter = new SQLiteAdapter({
  schema,
  migrations,
  dbName: 'watery',
  onSetUpError: (error) => {
    console.error('Database setup error:', error);
  },
});

export const database = new Database({
  adapter,
  modelClasses: [User, WaterIntake, Achievement, Streak],
});

