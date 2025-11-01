import { schemaMigrations } from '@nozbe/watermelondb/Schema/migrations';

// Since we're starting with schema version 1, there are no migrations yet
// Future migrations will be added here when the schema version increases
export const migrations = schemaMigrations({
  migrations: [
    // Add migrations here when you update the schema version
    // Example:
    // {
    //   toVersion: 2,
    //   steps: [
    //     addColumns({
    //       table: 'users',
    //       columns: [
    //         { name: 'new_field', type: 'string', isOptional: true },
    //       ],
    //     }),
    //   ],
    // },
  ],
});

