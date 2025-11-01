import { useEffect, useState } from 'react';
import { getOrCreateUser } from '@/lib/services/userService';
import { getCurrentLocation } from '@/lib/services/locationService';
import { getWeatherData } from '@/lib/services/weatherService';
import { updateUser } from '@/lib/services/userService';
import User from '@/lib/db/models/User';

export function useUser() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const currentUser = await getOrCreateUser();
      setUser(currentUser);

      // Automatically update weather-based climate if location is available
      if (!currentUser.locationLatitude || !currentUser.locationLongitude) {
        const location = await getCurrentLocation();
        if (location && currentUser) {
          const weather = await getWeatherData(
            location.coords.latitude,
            location.coords.longitude
          );
          if (weather && weather.climate !== currentUser.climate) {
            await updateUser(currentUser.id, {
              climate: weather.climate,
              locationLatitude: location.coords.latitude,
              locationLongitude: location.coords.longitude,
            });
            // Reload user to get updated data
            const updatedUser = await getOrCreateUser();
            setUser(updatedUser);
          }
        }
      }
    } catch (error) {
      console.error('Error loading user:', error);
    } finally {
      setLoading(false);
    }
  };

  return {
    user,
    loading,
    refresh: loadUser,
  };
}

