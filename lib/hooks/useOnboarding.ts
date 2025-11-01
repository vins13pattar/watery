import { useEffect, useState } from 'react';
import { getOrCreateUser } from '@/lib/services/userService';
import User from '@/lib/db/models/User';

/**
 * Check if user needs onboarding (has default values)
 */
export function useOnboarding() {
  const [needsOnboarding, setNeedsOnboarding] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkOnboardingStatus();
  }, []);

  const checkOnboardingStatus = async () => {
    try {
      const user = await getOrCreateUser();
      // Check if user has default values (indicating they haven't completed onboarding)
      const hasDefaultValues =
        user.weight === 70 &&
        user.height === 170 &&
        user.age === 30 &&
        user.activityLevel === 'moderate' &&
        user.climate === 'temperate';

      // Also check if created_at and updated_at are very close (same second)
      // which indicates a fresh user
      const timeDiff = Math.abs(
        user.createdAt.getTime() - user.updatedAt.getTime()
      );
      const isNewUser = timeDiff < 1000; // Less than 1 second difference

      setNeedsOnboarding(hasDefaultValues && isNewUser);
    } catch (error) {
      console.error('Error checking onboarding status:', error);
      setNeedsOnboarding(false);
    } finally {
      setLoading(false);
    }
  };

  return {
    needsOnboarding,
    loading,
    refresh: checkOnboardingStatus,
  };
}

