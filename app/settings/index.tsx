import * as React from 'react';
import { ScrollView, View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NotificationSettings } from '@/components/settings/NotificationSettings';

export default function SettingsScreen() {
  return (
    <SafeAreaView className="flex-1 bg-gradient-to-br from-purple-50 via-pink-50 to-fuchsia-50 dark:from-gray-950 dark:via-purple-950/20 dark:to-pink-950/20">
      <ScrollView 
        className="flex-1 px-5 pt-4 tablet:px-10 desktop:px-16" 
        contentContainerStyle={{ maxWidth: 900, alignSelf: 'center', width: '100%', paddingBottom: 48 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Header */}
        <View className="mb-10 tablet:mb-14">
          <View className="mb-5 flex-row items-center">
            <View className="mr-3 h-2 w-20 rounded-full bg-gradient-to-r from-purple-500 to-pink-500" />
            <Text className="text-xs font-extrabold uppercase tracking-[0.15em] text-purple-700 dark:text-purple-300">
              Preferences
            </Text>
          </View>
          
          <Text className="mb-3 text-6xl font-black leading-none tracking-tighter text-gray-900 tablet:text-7xl desktop:text-8xl dark:text-white">
            App
          </Text>
          <Text className="mb-5 bg-gradient-to-r from-purple-600 via-pink-600 to-fuchsia-600 bg-clip-text text-6xl font-black leading-none tracking-tighter text-transparent tablet:text-7xl desktop:text-8xl dark:from-purple-400 dark:via-pink-400 dark:to-fuchsia-400">
            Settings
          </Text>
          
          <Text className="max-w-2xl text-xl leading-relaxed text-gray-700 tablet:text-2xl dark:text-gray-300">
            Customize your experience and manage notifications
          </Text>
        </View>

        {/* Settings Card */}
        <View className="mb-8 overflow-hidden rounded-3xl bg-white/80 p-6 shadow-xl backdrop-blur-lg dark:bg-gray-900/80 tablet:p-8">
          <View className="mb-6 flex-row items-center">
            <Text className="text-3xl mr-3">🔔</Text>
            <Text className="text-2xl font-black text-gray-900 dark:text-white">
              Notifications
            </Text>
          </View>
          <NotificationSettings />
        </View>

        {/* Tips Card */}
        <View className="rounded-3xl bg-gradient-to-r from-purple-100 to-pink-100 p-6 dark:from-purple-900/30 dark:to-pink-900/30">
          <Text className="mb-3 text-lg font-black text-gray-900 dark:text-white">
            💡 Smart Reminders
          </Text>
          <Text className="text-base leading-relaxed text-gray-700 dark:text-gray-300">
            Enable notifications to receive timely hydration reminders throughout the day. Consistent reminders help build lasting healthy habits!
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

