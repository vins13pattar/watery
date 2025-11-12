import { useEffect, useState, useRef } from 'react';
import { getOrCreateUser } from '@/lib/services/userService';
import { getCurrentLocation } from '@/lib/services/locationService';
import { getWeatherData } from '@/lib/services/weatherService';
import { updateUser } from '@/lib/services/userService';
import type { User } from '@/lib/db/types';
import { dataCache, createCacheKey } from '@/lib/utils/cache';

const USER_CACHE_KEY = 'user:current';
const WEATHER_UPDATE_INTERVAL = 24 * 60 * 60 * 1000; // 24 hours

export function useUser() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    // Delay initial load slightly to ensure navigation context is ready
    const timeoutId = setTimeout(() => {
      if (mountedRef.current) {
        loadUser();
      }
    }, 0);

    return () => {
      mountedRef.current = false;
      clearTimeout(timeoutId);
    };
  }, []);

  const loadUser = async () => {
    if (!mountedRef.current) return;

    try {
      // Try to get user from cache first
      const cachedUser = dataCache.get<User>(USER_CACHE_KEY);
      if (cachedUser) {
        if (mountedRef.current) {
          setUser(cachedUser);
          setLoading(false);
        }
        // Still fetch fresh data in background
        fetchUserInBackground();
        return;
      }

      const currentUser = await getOrCreateUser();
      
      if (!mountedRef.current) return;
      
      setUser(currentUser);
      dataCache.set(USER_CACHE_KEY, currentUser, 60000); // Cache for 1 minute

      // Only update weather if it's been more than 24 hours since last update
      const lastWeatherUpdate = currentUser.updatedAt || 0;
      const shouldUpdateWeather = Date.now() - lastWeatherUpdate > WEATHER_UPDATE_INTERVAL;

      if (shouldUpdateWeather && (!currentUser.locationLatitude || !currentUser.locationLongitude)) {
        // Update weather in background, don't block UI
        // Delay to ensure navigation context is ready
        setTimeout(() => {
          if (mountedRef.current) {
            updateWeatherInBackground(currentUser);
          }
        }, 100);
      }
    } catch (error) {
      console.error('Error loading user:', error);
      if (mountedRef.current) {
        setLoading(false);
      }
    } finally {
      if (mountedRef.current) {
        setLoading(false);
      }
    }
  };

  const fetchUserInBackground = async () => {
    if (!mountedRef.current) return;

    try {
      const currentUser = await getOrCreateUser();
      if (mountedRef.current) {
        setUser(currentUser);
        dataCache.set(USER_CACHE_KEY, currentUser, 60000);
      }
    } catch (error) {
      console.error('Error fetching user in background:', error);
    }
  };

  const updateWeatherInBackground = async (currentUser: User) => {
    if (!mountedRef.current) return;

    try {
      const location = await getCurrentLocation();
      if (location && currentUser && mountedRef.current) {
        const weather = await getWeatherData(
          location.coords.latitude,
          location.coords.longitude
        );
        if (weather && weather.climate !== currentUser.climate && mountedRef.current) {
          await updateUser(currentUser.id, {
            climate: weather.climate,
            locationLatitude: location.coords.latitude,
            locationLongitude: location.coords.longitude,
          });
          // Update cache and state
          const updatedUser = await getOrCreateUser();
          if (mountedRef.current) {
            setUser(updatedUser);
            dataCache.set(USER_CACHE_KEY, updatedUser, 60000);
          }
        }
      }
    } catch (error) {
      console.error('Error updating weather in background:', error);
    }
  };

  return {
    user,
    loading,
    refresh: loadUser,
  };
}

