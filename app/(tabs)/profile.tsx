import * as React from 'react';
import { ScrollView, View, Text, ActivityIndicator, Alert, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { UserAttributesForm } from '@/components/profile/UserAttributesForm';
import { GoalSettings } from '@/components/profile/GoalSettings';
import { useUser } from '@/lib/hooks/useUser';
import { updateUser } from '@/lib/services/userService';
import { calculateDailyWaterGoal } from '@/constants/waterGoals';

export default function ProfileScreen() {
  const router = useRouter();
  const { user, loading: userLoading, refresh } = useUser();
  const [saving, setSaving] = React.useState(false);

  const handleSaveAttributes = async (values: {
    weight: number;
    height: number;
    age: number;
    activityLevel: string;
    climate: string;
  }) => {
    try {
      setSaving(true);
      if (!user) return;

      await updateUser(user.id, {
        weight: values.weight,
        height: values.height,
        age: values.age,
        activityLevel: values.activityLevel as any,
        climate: values.climate as any,
      });
      
      await refresh();
      Alert.alert('Success', 'Profile updated successfully!');
    } catch (error) {
      console.error('Error updating profile:', error);
      Alert.alert('Error', 'Failed to update profile. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleSaveGoal = async (goal: number) => {
    try {
      setSaving(true);
      if (!user) return;

      await updateUser(user.id, {
        dailyGoalMl: goal,
      });
      
      await refresh();
      Alert.alert('Success', 'Daily goal updated successfully!');
    } catch (error) {
      console.error('Error updating goal:', error);
      Alert.alert('Error', 'Failed to update goal. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  if (userLoading || !user) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-gray-50 dark:bg-gray-900">
        <ActivityIndicator size="large" color="#0090E6" />
        <Text className="mt-4 text-gray-600 dark:text-gray-400">Loading profile...</Text>
      </SafeAreaView>
    );
  }

  const calculatedGoal = calculateDailyWaterGoal(
    user.weight,
    user.activityLevel,
    user.climate
  );

  return (
    <SafeAreaView className="flex-1 bg-gray-50 dark:bg-gray-900">
      <ScrollView 
        className="flex-1 px-4 pt-6 tablet:px-8 desktop:px-12" 
        contentContainerStyle={{ maxWidth: 800, alignSelf: 'center', width: '100%' }}
        showsVerticalScrollIndicator={false}
      >
        <View className="mb-6 tablet:mb-8">
          <Text className="mb-2 text-3xl tablet:text-4xl desktop:text-5xl font-bold text-gray-900 dark:text-gray-100">
            Profile
          </Text>
          <Text className="text-base tablet:text-lg text-gray-600 dark:text-gray-400">
            Manage your profile and settings
          </Text>
        </View>

        <UserAttributesForm
          initialValues={{
            weight: user.weight,
            height: user.height,
            age: user.age,
            activityLevel: user.activityLevel,
            climate: user.climate,
          }}
          onSubmit={handleSaveAttributes}
          loading={saving}
          className="mb-6"
        />

        <GoalSettings
          currentGoal={user.dailyGoalMl}
          calculatedGoal={calculatedGoal}
          onSave={handleSaveGoal}
          loading={saving}
          className="mb-6"
        />

        <Pressable
          onPress={() => router.push('/settings')}
          className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900"
        >
          <View className="flex-row items-center justify-between">
            <View>
              <Text className="text-base font-semibold text-gray-900 dark:text-gray-100">
                Notification Settings
              </Text>
              <Text className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                Manage reminders and notifications
              </Text>
            </View>
            <Text className="text-gray-400">›</Text>
          </View>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

