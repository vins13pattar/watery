import { database } from '@/lib/db/database';
import User from '@/lib/db/models/User';
import WaterIntake from '@/lib/db/models/WaterIntake';
import Achievement from '@/lib/db/models/Achievement';
import Streak from '@/lib/db/models/Streak';
import { cloudApiClient } from '@/lib/api/cloudClient';
import { API_ENDPOINTS } from '@/lib/api/endpoints';

/**
 * Push local changes to cloud
 */
export async function pushToCloud(userId: string): Promise<void> {
  if (!cloudApiClient.isConfigured()) {
    console.warn('Cloud sync not configured');
    return;
  }

  try {
    // Get all pending changes
    const users = await database.get<User>('users').query().fetch();
    const user = users.find((u) => u.id === userId);
    
    if (!user) return;
    
    const pendingIntakes = await database
      .get<WaterIntake>('water_intakes')
      .query()
      .fetch()
      .then((i) => i.filter((intake) => intake.userId === userId && intake.syncStatus === 'pending'));
    
    const pendingAchievements = await database
      .get<Achievement>('achievements')
      .query()
      .fetch()
      .then((a) => a.filter((ach) => ach.userId === userId && ach.syncStatus === 'pending'));
    
    const pendingStreaks = await database
      .get<Streak>('streaks')
      .query()
      .fetch()
      .then((s) => s.filter((streak) => streak.userId === userId && streak.syncStatus === 'pending'));
    
    // Push to cloud API
    await cloudApiClient.post(API_ENDPOINTS.SYNC_PUSH, {
      user: user._raw,
      intakes: pendingIntakes.map((i) => i._raw),
      achievements: pendingAchievements.map((a) => a._raw),
      streaks: pendingStreaks.map((s) => s._raw),
    });
    
    // Mark as synced
    await database.write(async () => {
      await user.update((u) => {
        u.syncStatus = 'synced';
      });
      
      for (const intake of pendingIntakes) {
        await intake.update((i) => {
          i.syncStatus = 'synced';
        });
      }
      
      for (const achievement of pendingAchievements) {
        await achievement.update((a) => {
          a.syncStatus = 'synced';
        });
      }
      
      for (const streak of pendingStreaks) {
        await streak.update((s) => {
          s.syncStatus = 'synced';
        });
      }
    });
  } catch (error) {
    console.error('Error syncing to cloud:', error);
    throw error;
  }
}

/**
 * Pull changes from cloud
 */
export async function pullFromCloud(userId: string): Promise<void> {
  if (!cloudApiClient.isConfigured()) {
    console.warn('Cloud sync not configured');
    return;
  }

  try {
    const data = await cloudApiClient.get(`${API_ENDPOINTS.SYNC_PULL}?userId=${userId}`);
    // TODO: Implement merge logic with conflict resolution using syncUtils
    console.log('Pulled data from cloud:', data);
  } catch (error) {
    console.error('Error pulling from cloud:', error);
    throw error;
  }
}

