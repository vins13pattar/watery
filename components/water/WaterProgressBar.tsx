import * as React from 'react';
import { View, Text } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { Progress } from '@/components/ui/progress';
import { formatWaterAmount } from '@/lib/utils/calculations';
import { cn } from '@/lib/utils';

export interface WaterProgressBarProps {
  current: number;
  goal: number;
  className?: string;
}

export function WaterProgressBar({ current, goal, className }: WaterProgressBarProps) {
  const percentage = Math.min(100, Math.round((current / goal) * 100));
  const scale = useSharedValue(1);

  React.useEffect(() => {
    scale.value = withTiming(current >= goal ? 1.05 : 1, { duration: 300 });
  }, [percentage, current, goal]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <View className={cn('w-full', className)}>
      <View className="mb-5 flex-row items-baseline justify-between">
        <View>
          <Text className="text-5xl tablet:text-6xl font-black text-gray-900 dark:text-gray-100 tracking-tight">
            {formatWaterAmount(current)}
          </Text>
          <Text className="mt-2 text-base font-semibold text-gray-700 dark:text-gray-300">
            of {formatWaterAmount(goal)} daily goal
          </Text>
        </View>
        <Animated.View style={animatedStyle}>
          <View className="items-end">
            <Text className="text-4xl tablet:text-5xl font-black text-cyan-700 dark:text-cyan-300">
              {percentage}%
            </Text>
            {current >= goal && (
              <Text className="mt-1 text-sm font-bold text-green-700 dark:text-green-300">
                🎉 Goal achieved!
              </Text>
            )}
          </View>
        </Animated.View>
      </View>
      <View className="relative">
        <Progress value={percentage} className="h-5 rounded-full" />
      </View>
      {percentage > 0 && percentage < 100 && (
        <View className="mt-4 flex-row items-center">
          <View className="h-2.5 w-2.5 rounded-full bg-cyan-600 mr-2.5 dark:bg-cyan-400" />
          <Text className="text-base font-semibold text-gray-700 dark:text-gray-300">
            {formatWaterAmount(goal - current)} remaining
          </Text>
        </View>
      )}
    </View>
  );
}

