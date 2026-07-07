import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

// Configure how notifications are handled when app is in foreground
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

/**
 * Request notification permissions
 */
export async function requestNotificationPermissions(): Promise<boolean> {
  try {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    
    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }
    
    if (finalStatus !== 'granted') {
      return false;
    }
    
    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('default', {
        name: 'default',
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: '#FF231F7C',
      });
    }
    
    return true;
  } catch (error) {
    console.error('Error requesting notification permissions:', error);
    return false;
  }
}

/**
 * Schedule daily water reminder notifications
 */
export async function scheduleWaterReminders(
  times: string[] // Format: "HH:mm" (e.g., "09:00", "14:00")
): Promise<void> {
  const hasPermission = await requestNotificationPermissions();
  
  if (!hasPermission) {
    throw new Error('Notification permissions not granted');
  }
  
  // Cancel all existing notifications
  await Notifications.cancelAllScheduledNotificationsAsync();
  
  if (times.length === 0) {
    return;
  }
  
  // Schedule new notifications
  for (const time of times) {
    const [hours, minutes] = time.split(':').map(Number);
    
    if (isNaN(hours) || isNaN(minutes) || hours < 0 || hours > 23 || minutes < 0 || minutes > 59) {
      console.warn(`Invalid time format: ${time}`);
      continue;
    }
    
    const trigger: Notifications.DailyTriggerInput = {
      type: Notifications.SchedulableTriggerInputTypes.DAILY,
      hour: hours,
      minute: minutes,
    };
    
    // Create notification content without priority (channel handles importance on Android)
    const notificationContent: Notifications.NotificationContentInput = {
      title: '💧 Time to hydrate!',
      body: "Don't forget to drink water and stay hydrated!",
      sound: true,
      categoryIdentifier: 'WATER_REMINDER',
    };

    await Notifications.scheduleNotificationAsync({
      content: notificationContent,
      trigger,
    });
  }
}

/**
 * Send immediate notification
 */
export async function sendNotification(title: string, body: string): Promise<void> {
  // Create notification content without priority (channel handles importance on Android)
  const notificationContent: Notifications.NotificationContentInput = {
    title,
    body,
    sound: true,
  };

  await Notifications.scheduleNotificationAsync({
    content: notificationContent,
    trigger: null, // Immediate
  });
}

