import * as TaskManager from 'expo-task-manager';
import * as BackgroundFetch from 'expo-background-fetch';
import * as Location from 'expo-location';
import { getWeatherData } from '@/lib/services/weatherService';
import { getOrCreateUser, updateUser } from '@/lib/services/userService';
import { pushToCloud } from '@/lib/services/syncService';

const BACKGROUND_FETCH_TASK = 'background-fetch';
const LOCATION_TASK = 'location-update';

// Background fetch task for syncing and weather updates
TaskManager.defineTask(BACKGROUND_FETCH_TASK, async () => {
  try {
    const user = await getOrCreateUser();
    
    // Update weather if location is available
    if (user.locationLatitude && user.locationLongitude) {
      const weather = await getWeatherData(
        user.locationLatitude,
        user.locationLongitude
      );
      
      if (weather) {
        await updateUser(user.id, { climate: weather.climate });
      }
    }
    
    // Sync data to cloud
    try {
      await pushToCloud(user.id);
    } catch (syncError) {
      console.log('Background sync failed:', syncError);
    }
    
    return BackgroundFetch.BackgroundFetchResult.NewData;
  } catch (error) {
    console.error('Background fetch error:', error);
    return BackgroundFetch.BackgroundFetchResult.Failed;
  }
});

// Location task for periodic weather updates
TaskManager.defineTask(LOCATION_TASK, async ({ data, error }) => {
  if (error) {
    console.error('Location task error:', error);
    return;
  }
  
  if (data) {
    const { locations } = data as { locations: Location.LocationData[] };
    const location = locations[0];
    
    if (location) {
      const user = await getOrCreateUser();
      const weather = await getWeatherData(
        location.coords.latitude,
        location.coords.longitude
      );
      
      if (weather) {
        await updateUser(user.id, {
          climate: weather.climate,
          locationLatitude: location.coords.latitude,
          locationLongitude: location.coords.longitude,
        });
      }
    }
  }
});

/**
 * Register background fetch task
 */
export async function registerBackgroundFetch(): Promise<void> {
  try {
    await BackgroundFetch.registerTaskAsync(BACKGROUND_FETCH_TASK, {
      minimumInterval: 15 * 60, // 15 minutes
      stopOnTerminate: false,
      startOnBoot: true,
    });
    console.log('Background fetch registered');
  } catch (error) {
    console.error('Error registering background fetch:', error);
  }
}

/**
 * Unregister background fetch task
 */
export async function unregisterBackgroundFetch(): Promise<void> {
  try {
    await BackgroundFetch.unregisterTaskAsync(BACKGROUND_FETCH_TASK);
    console.log('Background fetch unregistered');
  } catch (error) {
    console.error('Error unregistering background fetch:', error);
  }
}

