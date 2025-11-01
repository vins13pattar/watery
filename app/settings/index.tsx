import * as React from 'react';
import { ScrollView, View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NotificationSettings } from '@/components/settings/NotificationSettings';

export default function SettingsScreen() {
  return (
    <SafeAreaView className="flex-1 bg-gray-50 dark:bg-gray-900">
      <ScrollView 
        className="flex-1 px-4 pt-6 tablet:px-8 desktop:px-12" 
        contentContainerStyle={{ maxWidth: 800, alignSelf: 'center', width: '100%' }}
        showsVerticalScrollIndicator={false}
      >
        <View className="mb-6 tablet:mb-8">
          <Text className="mb-2 text-3xl tablet:text-4xl desktop:text-5xl font-bold text-gray-900 dark:text-gray-100">
            Settings
          </Text>
          <Text className="text-base tablet:text-lg text-gray-600 dark:text-gray-400">
            Manage your app preferences
          </Text>
        </View>

        <NotificationSettings />
      </ScrollView>
    </SafeAreaView>
  );
}

