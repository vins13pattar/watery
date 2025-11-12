import * as SQLite from 'expo-sqlite';

// Database instance
let db: SQLite.SQLiteDatabase | null = null;
let initPromise: Promise<SQLite.SQLiteDatabase> | null = null;

/**
 * Initialize the database and create tables
 */
export async function initDatabase(): Promise<SQLite.SQLiteDatabase> {
  if (db) {
    return db;
  }

  // If initialization is in progress, wait for it
  if (initPromise) {
    return initPromise;
  }

  initPromise = (async () => {
    try {
      db = await SQLite.openDatabaseAsync('watery.db');

      // Enable foreign keys
      await db.execAsync('PRAGMA foreign_keys = ON;');

      // Create tables
      await db.execAsync(`
    -- Users table
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY NOT NULL,
      weight REAL NOT NULL,
      height REAL NOT NULL,
      age INTEGER NOT NULL,
      activity_level TEXT NOT NULL,
      climate TEXT NOT NULL,
      daily_goal_ml REAL NOT NULL,
      location_latitude REAL,
      location_longitude REAL,
      sync_status TEXT NOT NULL DEFAULT 'pending',
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL
    );

    -- Water intakes table
    CREATE TABLE IF NOT EXISTS water_intakes (
      id TEXT PRIMARY KEY NOT NULL,
      amount_ml REAL NOT NULL,
      timestamp INTEGER NOT NULL,
      glass_size_id TEXT,
      user_id TEXT NOT NULL,
      sync_status TEXT NOT NULL DEFAULT 'pending',
      created_at INTEGER NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
    );

    -- Create index on user_id for water_intakes
    CREATE INDEX IF NOT EXISTS idx_water_intakes_user_id ON water_intakes(user_id);
    CREATE INDEX IF NOT EXISTS idx_water_intakes_timestamp ON water_intakes(timestamp);

    -- Achievements table
    CREATE TABLE IF NOT EXISTS achievements (
      id TEXT PRIMARY KEY NOT NULL,
      achievement_type TEXT NOT NULL,
      user_id TEXT NOT NULL,
      unlocked_at INTEGER NOT NULL,
      sync_status TEXT NOT NULL DEFAULT 'pending',
      created_at INTEGER NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
    );

    -- Create index on user_id for achievements
    CREATE INDEX IF NOT EXISTS idx_achievements_user_id ON achievements(user_id);

    -- Streaks table
    CREATE TABLE IF NOT EXISTS streaks (
      id TEXT PRIMARY KEY NOT NULL,
      user_id TEXT NOT NULL,
      current_streak INTEGER NOT NULL,
      longest_streak INTEGER NOT NULL,
      last_date INTEGER NOT NULL,
      sync_status TEXT NOT NULL DEFAULT 'pending',
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
    );

    -- Create index on user_id for streaks
    CREATE INDEX IF NOT EXISTS idx_streaks_user_id ON streaks(user_id);
  `);

      return db;
    } catch (error) {
      initPromise = null;
      throw error;
    }
  })();

  return initPromise;
}

/**
 * Get the database instance
 * Ensures foreign keys are enabled on every access
 */
export async function getDatabase(): Promise<SQLite.SQLiteDatabase> {
  if (!db) {
    return initDatabase();
  }
  
  // Ensure foreign keys are enabled (they should be, but this is a safeguard)
  await db.execAsync('PRAGMA foreign_keys = ON;');
  
  return db;
}

/**
 * Close the database connection
 */
export async function closeDatabase(): Promise<void> {
  if (db) {
    await db.closeAsync();
    db = null;
  }
}

/**
 * Delete the database file and reset state
 */
export async function resetDatabase(): Promise<void> {
  // Ensure any open connection is closed
  if (db) {
    await db.closeAsync();
    db = null;
  }

  initPromise = null;

  // Delete the SQLite file
  await SQLite.deleteDatabaseAsync('watery.db');
}

/**
 * Generate a unique ID for database records
 */
export function generateId(): string {
  return `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

