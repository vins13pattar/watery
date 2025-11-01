import * as React from 'react';
import { View, Text } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  interpolate,
} from 'react-native-reanimated';
import { formatWaterAmount } from '@/lib/utils/calculations';
import { cn } from '@/lib/utils';

export interface WaterLevelIndicatorProps {
  current: number;
  goal: number;
  className?: string;
}

export function WaterLevelIndicator({ current, goal, className }: WaterLevelIndicatorProps) {
  const waterLevel = useSharedValue(0);

  React.useEffect(() => {
    const percentage = Math.min(100, (current / goal) * 100);
    waterLevel.value = withTiming(percentage, { duration: 500 });
  }, [current, goal, waterLevel]);

  const animatedStyle = useAnimatedStyle(() => {
    const height = interpolate(waterLevel.value, [0, 100], [0, 100]);
    return {
      height: `${height}%`,
    };
  });

  const percentage = Math.min(100, Math.round((current / goal) * 100));

  return (
    <View className={cn('w-full', className)}>
      <View className="relative h-48 overflow-hidden rounded-2xl border-2 border-primary-300 bg-primary-100 dark:border-primary-700 dark:bg-primary-900/30">
        {/* Water level animation */}
        <Animated.View
          className="absolute bottom-0 w-full"
          style={[
            animatedStyle,
            {
              backgroundColor: '#4DD0E1',
              borderBottomLeftRadius: 14,
              borderBottomRightRadius: 14,
              opacity: 0.8,
            },
          ]}
        />
        
        {/* Wave effect overlay */}
        <View className="absolute inset-0 items-center justify-center">
          <Text className="z-10 text-4xl font-bold text-gray-700 dark:text-gray-300">
            {formatWaterAmount(current)}
          </Text>
          <Text className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            {percentage}%
          </Text>
        </View>

        {/* Goal marker line */}
        {percentage < 100 && (
          <View
            className="absolute left-0 right-0 h-0.5 bg-primary-500 opacity-50"
            style={{ bottom: `${(goal / goal) * 100}%` }}
          />
        )}
      </View>
    </View>
  );
}

