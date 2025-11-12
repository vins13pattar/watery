import * as React from 'react';
import { View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  interpolate,
} from 'react-native-reanimated';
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
      opacity: waterLevel.value > 0 ? 0.85 : 0,
    };
  });

  const glowStyle = useAnimatedStyle(() => {
    const opacity = interpolate(waterLevel.value, [0, 100], [0, 0.3]);
    return {
      opacity,
    };
  });

  const percentage = Math.min(100, Math.round((current / goal) * 100));

  return (
    <View className={cn('w-full', className)}>
      <View className="relative h-64 tablet:h-72 overflow-hidden rounded-3xl border-2 border-cyan-300 bg-cyan-50/90 dark:border-cyan-800/50 dark:bg-cyan-950/50 shadow-xl shadow-cyan-200/50 dark:shadow-cyan-900/50">
        {/* Glow effect */}
        <Animated.View
          className="absolute inset-0"
          style={[
            glowStyle,
            {
              backgroundColor: '#4DD0E1',
              borderRadius: 24,
            },
          ]}
        />
        
        {/* Water level animation */}
        <Animated.View
          className="absolute bottom-0 w-full"
          style={[
            animatedStyle,
            {
              backgroundColor: '#4DD0E1',
              borderBottomLeftRadius: 22,
              borderBottomRightRadius: 22,
            },
          ]}
        >
          {/* Shimmer effect */}
          <View className="absolute inset-0" style={{ backgroundColor: 'rgba(255, 255, 255, 0.2)' }} />
        </Animated.View>
        
        {/* Goal marker line */}
        {percentage < 100 && (
          <View
            className="absolute left-0 right-0 h-1 bg-cyan-600/70 dark:bg-cyan-500/60"
            style={{ bottom: `${(goal / goal) * 100}%` }}
          />
        )}

        {/* Subtle pattern overlay */}
        <View className="absolute inset-0 opacity-5" 
          style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)',
            backgroundSize: '20px 20px',
          }}
        />
      </View>
    </View>
  );
}

