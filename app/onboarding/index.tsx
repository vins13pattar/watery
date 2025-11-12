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
      <SafeAreaView className="flex-1 bg-gradient-to-br from-cyan-500 via-blue-500 to-indigo-600 dark:from-cyan-600 dark:via-blue-600 dark:to-indigo-700">
        <ScrollView
          className="flex-1"
          contentContainerStyle={{ flexGrow: 1 }}
          showsVerticalScrollIndicator={false}
        >
          <View className="flex-1 items-center justify-center px-6 py-16 tablet:px-12 desktop:px-20">
            {/* Animated Water Drop Icon */}
            <View className="relative mb-12">
              <View className="absolute h-40 w-40 rounded-full bg-white/20 blur-3xl" />
              <View className="relative h-36 w-36 items-center justify-center rounded-full bg-white/30 shadow-2xl backdrop-blur-lg tablet:h-44 tablet:w-44">
                <Text className="text-8xl tablet:text-9xl">💧</Text>
              </View>
            </View>
            
            {/* Welcome Text */}
            <View className="mb-10 items-center">
              <Text className="mb-4 text-center text-7xl font-black leading-none tracking-tighter text-white tablet:text-8xl">
                Welcome to
              </Text>
              <Text className="mb-6 text-center text-7xl font-black leading-none tracking-tighter text-white tablet:text-8xl">
                Watery
              </Text>
              <Text className="max-w-2xl text-center text-xl leading-relaxed text-blue-50 tablet:text-2xl">
                Your personal hydration companion with smart tracking and fun achievements
              </Text>
            </View>

            {/* Feature Highlights */}
            <View className="mb-12 w-full max-w-2xl flex-row flex-wrap justify-center gap-4">
              <View className="min-w-[140px] flex-1 rounded-2xl bg-white/20 p-4 backdrop-blur-lg">
                <Text className="mb-2 text-center text-3xl">📊</Text>
                <Text className="text-center text-sm font-bold text-white">
                  Track Progress
                </Text>
              </View>
              <View className="min-w-[140px] flex-1 rounded-2xl bg-white/20 p-4 backdrop-blur-lg">
                <Text className="mb-2 text-center text-3xl">🏆</Text>
                <Text className="text-center text-sm font-bold text-white">
                  Earn Rewards
                </Text>
              </View>
              <View className="min-w-[140px] flex-1 rounded-2xl bg-white/20 p-4 backdrop-blur-lg">
                <Text className="mb-2 text-center text-3xl">🔥</Text>
                <Text className="text-center text-sm font-bold text-white">
                  Build Streaks
                </Text>
              </View>
            </View>

            {/* CTA Card */}
            <Card className="w-full max-w-md border-0 bg-white/95 shadow-2xl backdrop-blur-xl dark:bg-gray-900/95">
              <CardContent className="p-8 tablet:p-10">
                <Text className="mb-3 text-center text-2xl font-black text-gray-900 dark:text-white">
                  Let's Get Started
                </Text>
                <Text className="mb-8 text-center text-base leading-relaxed text-gray-600 dark:text-gray-400">
                  Personalize your hydration goals in just a few steps
                </Text>
                <Button onPress={() => setStep(1)} size="lg" className="shadow-lg">
                  <Text className="text-lg font-bold">Begin Journey →</Text>
                </Button>
              </CardContent>
            </Card>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-gradient-to-br from-cyan-50 via-blue-50 to-indigo-50 dark:from-gray-950 dark:via-cyan-950/20 dark:to-blue-950/20">
      <ScrollView 
        className="flex-1 px-5 pt-4 tablet:px-10 desktop:px-16" 
        contentContainerStyle={{ maxWidth: 900, alignSelf: 'center', width: '100%', paddingBottom: 48 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Enhanced Header Section */}
        <View className="mb-10 tablet:mb-14">
          <View className="mb-5 flex-row items-center">
            <View className="mr-3 h-2 w-20 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500" />
            <Text className="text-xs font-extrabold uppercase tracking-[0.15em] text-cyan-700 dark:text-cyan-300">
              Step 1 of 1
            </Text>
          </View>
          
          <Text className="mb-3 text-6xl font-black leading-none tracking-tighter text-gray-900 tablet:text-7xl desktop:text-8xl dark:text-white">
            Tell Us
          </Text>
          <Text className="mb-5 bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 bg-clip-text text-6xl font-black leading-none tracking-tighter text-transparent tablet:text-7xl desktop:text-8xl dark:from-cyan-400 dark:via-blue-400 dark:to-indigo-400">
            About You
          </Text>
          
          <Text className="max-w-2xl text-xl leading-relaxed text-gray-700 tablet:text-2xl dark:text-gray-300">
            We'll calculate your optimal daily hydration goal based on your unique profile
          </Text>
        </View>

        {/* Form Card */}
        <View className="mb-8 overflow-hidden rounded-3xl bg-white/80 p-6 shadow-xl backdrop-blur-lg dark:bg-gray-900/80 tablet:p-8">
          <View className="mb-6 flex-row items-center">
            <Text className="text-3xl mr-3">📝</Text>
            <Text className="text-2xl font-black text-gray-900 dark:text-white">
              Your Details
            </Text>
          </View>
          <UserAttributesForm
            onSubmit={handleComplete}
            loading={saving}
          />
        </View>

        {/* Info Card */}
        <View className="rounded-3xl bg-gradient-to-r from-cyan-100 to-blue-100 p-6 dark:from-cyan-900/30 dark:to-blue-900/30">
          <Text className="mb-3 text-lg font-black text-gray-900 dark:text-white">
            🎯 Why we need this
          </Text>
          <Text className="text-base leading-relaxed text-gray-700 dark:text-gray-300">
            Your weight, activity level, and climate help us calculate an accurate daily water intake goal that's perfectly tailored to your needs.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

