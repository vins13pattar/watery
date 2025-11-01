import { useEffect, useState } from 'react';
import * as Notifications from 'expo-notifications';
import {
  requestNotificationPermissions,
  scheduleWaterReminders,
  sendNotification,
} from '@/lib/services/notificationService';
import { config } from '@/constants/config';

export interface NotificationSettings {
  enabled: boolean;
  reminderTimes: string[]; // Format: "HH:mm"
}

export function useNotifications() {
  const [permissionGranted, setPermissionGranted] = useState<boolean>(false);
  const [reminderTimes, setReminderTimes] = useState<string[]>(config.defaultNotificationTimes);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkPermissions();
  }, []);

  const checkPermissions = async () => {
    try {
      const { status } = await Notifications.getPermissionsAsync();
      setPermissionGranted(status === 'granted');
    } catch (error) {
      console.error('Error checking notification permissions:', error);
    } finally {
      setLoading(false);
    }
  };

  const requestPermissions = async (): Promise<boolean> => {
    try {
      const granted = await requestNotificationPermissions();
      setPermissionGranted(granted);
      return granted;
    } catch (error) {
      console.error('Error requesting notification permissions:', error);
      return false;
    }
  };

  const updateReminders = async (times: string[]) => {
    try {
      if (permissionGranted) {
        await scheduleWaterReminders(times);
        setReminderTimes(times);
      }
    } catch (error) {
      console.error('Error updating reminders:', error);
      throw error;
    }
  };

  const sendTestNotification = async () => {
    try {
      await sendNotification(
        '💧 Time to hydrate!',
        "Don't forget to drink water and stay hydrated!"
      );
    } catch (error) {
      console.error('Error sending test notification:', error);
    }
  };

  return {
    permissionGranted,
    reminderTimes,
    loading,
    requestPermissions,
    updateReminders,
    sendTestNotification,
    refresh: checkPermissions,
  };
}

