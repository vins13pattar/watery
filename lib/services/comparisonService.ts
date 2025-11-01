import User from '@/lib/db/models/User';
import type { ActivityLevel, ClimateType } from '@/lib/db/models/User';
import { cloudApiClient } from '@/lib/api/cloudClient';
import { API_ENDPOINTS } from '@/lib/api/endpoints';

export interface ComparisonData {
  userAverage: number;
  demographicAverage: number;
  percentile: number; // 0-100
  totalUsers: number;
}

/**
 * Get anonymous comparison data for user's demographic
 */
export async function getComparisonData(user: User): Promise<ComparisonData | null> {
  if (!cloudApiClient.isConfigured()) {
    console.warn('Cloud API not configured');
    return null;
  }

  try {
    return await cloudApiClient.post<ComparisonData>(API_ENDPOINTS.COMPARISON_ANONYMOUS, {
      age: user.age,
      activityLevel: user.activityLevel,
      climate: user.climate,
      dailyGoalMl: user.dailyGoalMl,
    });
  } catch (error) {
    console.error('Error fetching comparison data:', error);
    return null;
  }
}

