import { useEffect, useState } from 'react';
import { getWeatherData } from '@/lib/services/weatherService';
import { getCurrentLocation } from '@/lib/services/locationService';
import type { WeatherData } from '@/lib/services/weatherService';
import type { ClimateType } from '@/lib/db/models/User';

export function useWeather() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchWeather = async () => {
    try {
      setLoading(true);
      setError(null);

      const location = await getCurrentLocation();
      
      if (!location) {
        setError('Location not available');
        return;
      }

      const weatherData = await getWeatherData(
        location.coords.latitude,
        location.coords.longitude
      );

      if (weatherData) {
        setWeather(weatherData);
      } else {
        setError('Failed to fetch weather data');
      }
    } catch (err) {
      console.error('Error fetching weather:', err);
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather();
  }, []);

  return {
    weather,
    loading,
    error,
    refresh: fetchWeather,
    climate: weather?.climate as ClimateType | undefined,
  };
}

