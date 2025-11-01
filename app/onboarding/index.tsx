import { UserAttributesForm } from '@/components/profile/UserAttributesForm';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { getOrCreateUser, updateUser } from '@/lib/services/userService';
import { useRouter } from 'expo-router';
import * as React from 'react';
import { Dimensions, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

export default function OnboardingScreen() {
  const router = useRouter();
  const [step, setStep] = React.useState(0);
  const [saving, setSaving] = React.useState(false);

  const handleComplete = async (values: {
    weight: number;
    height: number;
    age: number;
    activityLevel: string;
    climate: string;
  }) => {
    try {
      setSaving(true);
      const user = await getOrCreateUser();

      await updateUser(user.id, {
        weight: values.weight,
        height: values.height,
        age: values.age,
        activityLevel: values.activityLevel as any,
        climate: values.climate as any,
      });

      // Navigate to home
      router.replace('/(tabs)');
    } catch (error) {
      console.error('Error completing onboarding:', error);
    } finally {
      setSaving(false);
    }
  };

  if (step === 0) {
  return (
    <SafeAreaView className="flex-1 bg-primary-500 dark:bg-primary-600">
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-1 items-center justify-center px-6 py-12 tablet:px-12 desktop:px-16">
            <Text className="mb-4 text-6xl">💧</Text>
            <Text className="mb-4 text-center text-4xl font-bold text-white">
              Welcome to Watery!
            </Text>
            <Text className="mb-8 text-center text-lg text-primary-50">
              Stay hydrated and track your daily water intake with fun gamification
              features
            </Text>
            <Card className="w-full max-w-md">
              <CardContent className="p-6">
                <Text className="mb-4 text-center text-base text-gray-700 dark:text-gray-300">
                  Let's personalize your experience by setting up your profile
                </Text>
                <Button onPress={() => setStep(1)} size="lg">
                  Get Started
                </Button>
              </CardContent>
            </Card>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-50 dark:bg-gray-900">
      <ScrollView 
        className="flex-1 px-4 pt-6 tablet:px-8 desktop:px-12" 
        contentContainerStyle={{ maxWidth: 800, alignSelf: 'center', width: '100%' }}
        showsVerticalScrollIndicator={false}
      >
        <View className="mb-6 tablet:mb-8">
          <Text className="mb-2 text-3xl tablet:text-4xl desktop:text-5xl font-bold text-gray-900 dark:text-gray-100">
            Set Up Your Profile
          </Text>
          <Text className="text-base tablet:text-lg text-gray-600 dark:text-gray-400">
            Help us calculate your personalized daily water goal
          </Text>
        </View>

        <UserAttributesForm
          onSubmit={handleComplete}
          loading={saving}
          className="mb-6"
        />
      </ScrollView>
    </SafeAreaView>
  );
}

