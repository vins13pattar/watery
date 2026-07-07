import * as React from 'react';
import { View, Text, Switch, Alert } from 'react-native';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useNotifications } from '@/lib/hooks/useNotifications';
import { isValidTimeFormat } from '@/lib/utils/validators';

export function NotificationSettings() {
  const {
    permissionGranted,
    reminderTimes,
    loading,
    requestPermissions,
    updateReminders,
    sendTestNotification,
  } = useNotifications();

  const [enabled, setEnabled] = React.useState(permissionGranted);
  const [newReminderTime, setNewReminderTime] = React.useState('');
  const [localReminderTimes, setLocalReminderTimes] = React.useState(reminderTimes);
  const [saving, setSaving] = React.useState(false);

  // Mirror upstream permission/reminder changes into local editable state
  // (state-adjustment-during-render pattern)
  const [prevPermission, setPrevPermission] = React.useState(permissionGranted);
  if (prevPermission !== permissionGranted) {
    setPrevPermission(permissionGranted);
    setEnabled(permissionGranted);
  }
  const [prevReminderTimes, setPrevReminderTimes] = React.useState(reminderTimes);
  if (prevReminderTimes !== reminderTimes) {
    setPrevReminderTimes(reminderTimes);
    setLocalReminderTimes(reminderTimes);
  }

  const handleToggleEnabled = async (value: boolean) => {
    if (value && !permissionGranted) {
      const granted = await requestPermissions();
      if (!granted) {
        Alert.alert(
          'Permission Required',
          'Please enable notifications in your device settings to receive reminders.'
        );
        return;
      }
    }
    setEnabled(value);
    if (value) {
      await handleSaveReminders();
    }
  };

  const handleAddReminder = () => {
    if (!isValidTimeFormat(newReminderTime)) {
      Alert.alert('Invalid Time', 'Please enter time in HH:mm format (e.g., 09:00)');
      return;
    }

    if (localReminderTimes.includes(newReminderTime)) {
      Alert.alert('Duplicate Time', 'This reminder time already exists');
      return;
    }

    const updated = [...localReminderTimes, newReminderTime].sort();
    setLocalReminderTimes(updated);
    setNewReminderTime('');
  };

  const handleRemoveReminder = (time: string) => {
    const updated = localReminderTimes.filter((t) => t !== time);
    setLocalReminderTimes(updated);
  };

  const handleSaveReminders = async () => {
    try {
      setSaving(true);
      await updateReminders(localReminderTimes);
      Alert.alert('Success', 'Reminder settings saved!');
    } catch {
      Alert.alert('Error', 'Failed to save reminder settings. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleTestNotification = async () => {
    if (!permissionGranted) {
      Alert.alert('Permission Required', 'Please enable notifications first.');
      return;
    }
    await sendTestNotification();
    Alert.alert('Test Sent', 'You should receive a test notification shortly.');
  };

  if (loading) {
    return (
      <Card>
        <CardContent className="p-4">
          <Text className="text-center text-gray-600 dark:text-gray-400">Loading...</Text>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Notification Reminders</CardTitle>
        <CardDescription>
          Get reminded to drink water throughout the day
        </CardDescription>
      </CardHeader>
      <CardContent className="gap-4">
        <View className="flex-row items-center justify-between">
          <View className="flex-1">
            <Text className="text-base font-medium text-gray-900 dark:text-gray-100">
              Enable Notifications
            </Text>
            <Text className="text-sm text-gray-600 dark:text-gray-400">
              Receive reminders to stay hydrated
            </Text>
          </View>
          <Switch
            value={enabled}
            onValueChange={handleToggleEnabled}
            trackColor={{ false: '#E5E7EB', true: '#0090E6' }}
            thumbColor={enabled ? '#FFFFFF' : '#9CA3AF'}
          />
        </View>

        {enabled && (
          <>
            <View className="mt-4 border-t border-gray-200 pt-4 dark:border-gray-800">
              <Text className="mb-3 text-sm font-medium text-gray-900 dark:text-gray-100">
                Reminder Times
              </Text>

              {localReminderTimes.length > 0 && (
                <View className="mb-4 flex-row flex-wrap gap-2">
                  {localReminderTimes.map((time) => (
                    <Badge
                      key={time}
                      variant="secondary"
                      className="flex-row items-center gap-2 px-3 py-2"
                    >
                      <Text className="font-semibold">{time}</Text>
                      <Button
                        variant="ghost"
                        size="sm"
                        onPress={() => handleRemoveReminder(time)}
                        className="h-4 w-4 p-0"
                      >
                        <Text className="text-xs">×</Text>
                      </Button>
                    </Badge>
                  ))}
                </View>
              )}

              <View className="flex-row gap-2">
                <Input
                  value={newReminderTime}
                  onChangeText={setNewReminderTime}
                  placeholder="09:00"
                  inputClassName="flex-1"
                />
                <Button onPress={handleAddReminder} variant="outline">
                  Add
                </Button>
              </View>

              <Button
                onPress={handleSaveReminders}
                disabled={saving || localReminderTimes.length === 0}
                className="mt-4"
              >
                {saving ? 'Saving...' : 'Save Reminders'}
              </Button>
            </View>

            <View className="mt-4">
              <Button onPress={handleTestNotification} variant="outline" size="sm">
                Send Test Notification
              </Button>
            </View>
          </>
        )}

        {!permissionGranted && (
          <View className="rounded-lg bg-yellow-50 p-3 dark:bg-yellow-900/20">
            <Text className="text-sm text-yellow-800 dark:text-yellow-200">
              Notifications are disabled. Please enable them in your device settings.
            </Text>
          </View>
        )}
      </CardContent>
    </Card>
  );
}

