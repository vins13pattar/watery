import Constants from 'expo-constants';
import { getClimateFromTemperature } from '@/constants/waterGoals';
import type { ClimateType } from '@/lib/db/models/User';

const OPENWEATHER_API_KEY =
  process.env.EXPO_PUBLIC_OPENWEATHER_API_KEY ||
  Constants.expoConfig?.extra?.openWeatherApiKey;

export interface WeatherData {
  temperature: number;
  climate: ClimateType;
  description: string;
  humidity: number;
}

/**
 * Get weather data from OpenWeather API
 */
export async function getWeatherData(
  latitude: number,
  longitude: number
): Promise<WeatherData | null> {
  if (!OPENWEATHER_API_KEY) {
    console.warn('OpenWeather API key not configured');
    return null;
  }

  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=metric&appid=${OPENWEATHER_API_KEY}`;
    
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`Weather API error: ${response.status}`);
    }
    
    const data = await response.json();
    const temperature = data.main.temp;
    const climate = getClimateFromTemperature(temperature);
    
    return {
      temperature,
      climate,
      description: data.weather[0]?.description || 'Unknown',
      humidity: data.main.humidity || 0,
    };
  } catch (error) {
    console.error('Error fetching weather data:', error);
    return null;
  }
}

