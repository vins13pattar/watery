import { appSchema, tableSchema } from '@nozbe/watermelondb';

export const schema = appSchema({
  version: 1,
  tables: [
    tableSchema({
      name: 'users',
      columns: [
        { name: 'weight', type: 'number' },
        { name: 'height', type: 'number' },
        { name: 'age', type: 'number' },
        { name: 'activity_level', type: 'string' },
        { name: 'climate', type: 'string' },
        { name: 'daily_goal_ml', type: 'number' },
        { name: 'location_latitude', type: 'number', isOptional: true },
        { name: 'location_longitude', type: 'number', isOptional: true },
        { name: 'sync_status', type: 'string' },
        { name: 'created_at', type: 'number' },
        { name: 'updated_at', type: 'number' },
      ],
    }),
    tableSchema({
      name: 'water_intakes',
      columns: [
        { name: 'amount_ml', type: 'number' },
        { name: 'timestamp', type: 'number' },
        { name: 'glass_size_id', type: 'string', isOptional: true },
        { name: 'user_id', type: 'string', isIndexed: true },
        { name: 'sync_status', type: 'string' },
        { name: 'created_at', type: 'number' },
      ],
    }),
    tableSchema({
      name: 'achievements',
      columns: [
        { name: 'achievement_type', type: 'string' },
        { name: 'user_id', type: 'string', isIndexed: true },
        { name: 'unlocked_at', type: 'number' },
        { name: 'sync_status', type: 'string' },
        { name: 'created_at', type: 'number' },
      ],
    }),
    tableSchema({
      name: 'streaks',
      columns: [
        { name: 'user_id', type: 'string', isIndexed: true },
        { name: 'current_streak', type: 'number' },
        { name: 'longest_streak', type: 'number' },
        { name: 'last_date', type: 'number' },
        { name: 'sync_status', type: 'string' },
        { name: 'created_at', type: 'number' },
        { name: 'updated_at', type: 'number' },
      ],
    }),
  ],
});

