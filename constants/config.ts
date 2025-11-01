import Constants from 'expo-constants';

/**
 * Application configuration
 */
export const config = {
  // API Keys (from environment variables)
  openWeatherApiKey:
    process.env.EXPO_PUBLIC_OPENWEATHER_API_KEY ||
    Constants.expoConfig?.extra?.openWeatherApiKey,
  cloudApiUrl:
    process.env.EXPO_PUBLIC_CLOUD_API_URL ||
    Constants.expoConfig?.extra?.cloudApiUrl,
  cloudApiKey:
    process.env.EXPO_PUBLIC_CLOUD_API_KEY ||
    Constants.expoConfig?.extra?.cloudApiKey,

  // Default values
  defaultWeight: 70, // kg
  defaultHeight: 170, // cm
  defaultAge: 30, // years
  defaultActivityLevel: 'moderate' as const,
  defaultClimate: 'temperate' as const,

  // App settings
  minWaterGoal: 500, // ml
  maxWaterGoal: 10000, // ml (10L)
  defaultNotificationTimes: ['09:00', '14:00', '19:00'],
};

