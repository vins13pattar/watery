import * as TaskManager from 'expo-task-manager';
// TODO: Uncomment after installing expo-background-task
// import * as BackgroundTask from 'expo-background-task';
import * as Location from 'expo-location';
import { getWeatherData } from '@/lib/services/weatherService';
import { getOrCreateUser, updateUser } from '@/lib/services/userService';
import { pushToCloud } from '@/lib/services/syncService';

const BACKGROUND_FETCH_TASK = 'background-fetch';
const LOCATION_TASK = 'location-update';

// Temporary result enum until expo-background-task is installed
enum BackgroundTaskResult {
  NewData = 1,
  NoData = 2,
  Failed = 3,
}

// Background task for syncing and weather updates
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
    
    // TODO: After installing expo-background-task, replace with:
    // return BackgroundTask.BackgroundTaskResult.NewData;
    return BackgroundTaskResult.NewData;
  } catch (error) {
    console.error('Background task error:', error);
    // TODO: After installing expo-background-task, replace with:
    // return BackgroundTask.BackgroundTaskResult.Failed;
    return BackgroundTaskResult.Failed;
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
 * Register background task
 * Uses expo-background-task (replacement for deprecated expo-background-fetch)
 * Utilizes WorkManager on Android and BGTaskScheduler on iOS
 * 
 * TODO: After installing expo-background-task, uncomment the implementation
 */
export async function registerBackgroundFetch(): Promise<void> {
  try {
    // TODO: Uncomment after installing expo-background-task
    // await BackgroundTask.registerTaskAsync(BACKGROUND_FETCH_TASK, {
    //   minimumInterval: 15 * 60, // 15 minutes (minimum allowed is 15 minutes)
    // });
    console.log('Background task registration pending - install expo-background-task first');
  } catch (error) {
    console.error('Error registering background task:', error);
  }
}

/**
 * Unregister background task
 * 
 * TODO: After installing expo-background-task, uncomment the implementation
 */
export async function unregisterBackgroundFetch(): Promise<void> {
  try {
    // TODO: Uncomment after installing expo-background-task
    // await BackgroundTask.unregisterTaskAsync(BACKGROUND_FETCH_TASK);
    console.log('Background task unregistration pending - install expo-background-task first');
  } catch (error) {
    console.error('Error unregistering background task:', error);
  }
}

/**
 * Check if background task is registered
 */
export async function isBackgroundTaskRegistered(): Promise<boolean> {
  try {
    return await TaskManager.isTaskRegisteredAsync(BACKGROUND_FETCH_TASK);
  } catch (error) {
    console.error('Error checking background task status:', error);
    return false;
  }
}

