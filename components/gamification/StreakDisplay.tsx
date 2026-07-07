import * as React from 'react';
import { View, Text } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
  interpolate,
} from 'react-native-reanimated';
import { cn } from '@/lib/utils';

export interface StreakDisplayProps {
  currentStreak: number;
  longestStreak: number;
  className?: string;
}

export function StreakDisplay({
  currentStreak,
  longestStreak,
  className,
}: StreakDisplayProps) {
  const fireAnimation = useSharedValue(0);

  React.useEffect(() => {
    if (currentStreak > 0) {
      fireAnimation.value = withRepeat(
        withTiming(1, { duration: 1000 }),
        -1,
        true
      );
    }
  }, [currentStreak, fireAnimation]);

  const fireStyle = useAnimatedStyle(() => {
    const scale = interpolate(fireAnimation.value, [0, 1], [1, 1.1]);
    const opacity = interpolate(fireAnimation.value, [0, 1], [0.8, 1]);
    return {
      transform: [{ scale }],
      opacity,
    };
  });

  return (
    <View className={cn('items-center', className)}>
      <View className="mb-2 items-center">
        {currentStreak > 0 ? (
          <Animated.View style={fireStyle} className="items-center">
            <Text className="text-4xl">🔥</Text>
            <Text className="mt-1 text-3xl font-bold text-orange-600 dark:text-orange-400">
              {currentStreak}
            </Text>
          </Animated.View>
        ) : (
          <View className="items-center">
            <Text className="text-4xl">💧</Text>
            <Text className="mt-1 text-2xl font-semibold text-gray-400">
              Start your streak!
            </Text>
          </View>
        )}
      </View>
      <Text className="text-sm font-medium text-gray-700 dark:text-gray-300">
        Day Streak
      </Text>
      {longestStreak > currentStreak && (
        <Text className="mt-1 text-xs text-gray-500 dark:text-gray-400">
          Best: {longestStreak} days
        </Text>
      )}
    </View>
  );
}

