import { GoalSettings } from '@/components/profile/GoalSettings';
import { UserAttributesForm } from '@/components/profile/UserAttributesForm';
import { calculateDailyWaterGoal } from '@/constants/waterGoals';
import { useUser } from '@/lib/hooks/useUser';
import { updateUser } from '@/lib/services/userService';
import { Link } from 'expo-router';
import * as React from 'react';
import { ActivityIndicator, Alert, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ProfileScreen() {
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

  if (userLoading) {
    return (
      <SafeAreaView className="flex-1 bg-gradient-to-br from-purple-50 via-pink-50 to-fuchsia-50 dark:from-gray-950 dark:via-purple-950/30 dark:to-pink-950/30">
        <ScrollView className="flex-1 px-5 pt-4" showsVerticalScrollIndicator={false}>
          <View className="mb-10">
            <View className="mb-4 h-12 w-48 rounded-lg bg-gray-200 dark:bg-gray-700" />
            <View className="h-16 w-full rounded-lg bg-gray-200 dark:bg-gray-700" />
          </View>
          <View className="mb-8 h-32 rounded-3xl bg-white/60 dark:bg-gray-900/60" />
          <View className="mb-8 h-64 rounded-3xl bg-white/60 dark:bg-gray-900/60" />
        </ScrollView>
      </SafeAreaView>
    );
  }

  if (!user) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-gradient-to-br from-purple-50 via-pink-50 to-fuchsia-50 dark:from-gray-950 dark:via-purple-950/30 dark:to-pink-950/30">
        <View className="items-center space-y-4">
          <View className="rounded-full bg-white p-8 shadow-2xl dark:bg-gray-900/80">
            <ActivityIndicator size="large" color="#A855F7" />
          </View>
          <Text className="text-lg font-semibold text-gray-800 dark:text-gray-200">
            Loading your profile...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  const calculatedGoal = calculateDailyWaterGoal(
    user.weight,
    user.activityLevel,
    user.climate
  );

  return (
    <SafeAreaView className="flex-1 bg-gradient-to-br from-purple-50 via-pink-50 to-fuchsia-50 dark:from-gray-950 dark:via-purple-950/20 dark:to-pink-950/20">
      <ScrollView 
        className="flex-1 px-5 pt-4 tablet:px-10 desktop:px-16" 
        contentContainerStyle={{ maxWidth: 900, alignSelf: 'center', width: '100%', paddingBottom: 48 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Header with Profile Identity */}
        <View className="mb-10 tablet:mb-14">
          <View className="mb-5 flex-row items-center">
            <View className="mr-3 h-2 w-20 rounded-full bg-gradient-to-r from-purple-500 to-pink-500" />
            <Text className="text-xs font-extrabold uppercase tracking-[0.15em] text-purple-700 dark:text-purple-300">
              Your Space
            </Text>
          </View>
          
          <Text className="mb-3 text-6xl font-black leading-none tracking-tighter text-gray-900 tablet:text-7xl desktop:text-8xl dark:text-white">
            Your
          </Text>
          <Text className="mb-5 bg-gradient-to-r from-purple-600 via-pink-600 to-fuchsia-600 bg-clip-text text-6xl font-black leading-none tracking-tighter text-transparent tablet:text-7xl desktop:text-8xl dark:from-purple-400 dark:via-pink-400 dark:to-fuchsia-400">
            Profile
          </Text>
          
          <Text className="max-w-2xl text-xl leading-relaxed text-gray-700 tablet:text-2xl dark:text-gray-300">
            Personalize your hydration experience
          </Text>
        </View>

        {/* Profile Overview Card */}
        <View className="mb-8 overflow-hidden rounded-3xl bg-gradient-to-br from-purple-500 to-pink-500 p-8 shadow-2xl shadow-purple-500/30 dark:from-purple-600 dark:to-pink-600 dark:shadow-purple-900/50">
          <View className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-white/10" />
          <View className="absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-white/5" />
          
          <View className="relative flex-row items-center">
            <View className="mr-6 h-20 w-20 items-center justify-center rounded-full bg-white/20 backdrop-blur-lg tablet:h-24 tablet:w-24">
              <Text className="text-5xl tablet:text-6xl">👤</Text>
            </View>
            <View className="flex-1">
              <Text className="mb-2 text-sm font-bold uppercase tracking-wider text-purple-100">
                Daily Goal
              </Text>
              <Text className="text-4xl font-black text-white tablet:text-5xl">
                {user.dailyGoalMl}ml
              </Text>
            </View>
          </View>
        </View>

        {/* Profile Forms with Enhanced Visual Design */}
        <View className="mb-8 overflow-hidden rounded-3xl bg-white/80 p-6 shadow-xl backdrop-blur-lg dark:bg-gray-900/80 tablet:p-8">
          <View className="mb-6 flex-row items-center">
            <Text className="text-3xl mr-3">📝</Text>
            <Text className="text-2xl font-black text-gray-900 dark:text-white">
              Personal Information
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
          />
        </View>

        <View className="mb-8 overflow-hidden rounded-3xl bg-white/80 p-6 shadow-xl backdrop-blur-lg dark:bg-gray-900/80 tablet:p-8">
          <View className="mb-6 flex-row items-center">
            <Text className="text-3xl mr-3">🎯</Text>
            <Text className="text-2xl font-black text-gray-900 dark:text-white">
              Hydration Goal
            </Text>
          </View>
          <GoalSettings
            currentGoal={user.dailyGoalMl}
            calculatedGoal={calculatedGoal}
            onSave={handleSaveGoal}
            loading={saving}
          />
        </View>

        {/* Enhanced Settings Navigation */}
        <Link href="/settings" asChild>
          <Pressable className="mb-6 overflow-hidden rounded-3xl bg-white/80 p-8 shadow-xl backdrop-blur-lg active:opacity-80 dark:bg-gray-900/80">
            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center flex-1">
                <View className="mr-6 h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 shadow-lg tablet:h-20 tablet:w-20">
                  <Text className="text-3xl tablet:text-4xl">🔔</Text>
                </View>
                <View className="flex-1">
                  <Text className="mb-2 text-xl font-black text-gray-900 dark:text-white">
                    Notification Settings
                  </Text>
                  <Text className="text-base leading-relaxed text-gray-600 dark:text-gray-400">
                    Manage your reminders and alerts
                  </Text>
                </View>
              </View>
              <View className="ml-4 h-12 w-12 items-center justify-center rounded-full bg-purple-100 dark:bg-purple-900/50">
                <Text className="text-2xl text-purple-600 dark:text-purple-400">→</Text>
              </View>
            </View>
          </Pressable>
        </Link>

        {/* Profile Tips Section */}
        <View className="rounded-3xl bg-gradient-to-r from-purple-100 to-pink-100 p-6 dark:from-purple-900/30 dark:to-pink-900/30">
          <Text className="mb-3 text-lg font-black text-gray-900 dark:text-white">
            💡 Pro Tip
          </Text>
          <Text className="text-base leading-relaxed text-gray-700 dark:text-gray-300">
            Adjust your profile details regularly to ensure accurate hydration goals. Your body&apos;s needs change with seasons, activity levels, and lifestyle!
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

