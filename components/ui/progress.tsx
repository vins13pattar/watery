import * as React from 'react';
import { View, type ViewProps } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { cn } from '@/lib/utils';

export interface ProgressProps extends ViewProps {
  value: number; // 0-100
  className?: string;
  trackClassName?: string;
  fillClassName?: string;
}

export function Progress({
  value,
  className,
  trackClassName,
  fillClassName,
  ...props
}: ProgressProps) {
  const progress = useSharedValue(Math.max(0, Math.min(100, value)));

  React.useEffect(() => {
    progress.value = withTiming(Math.max(0, Math.min(100, value)), { duration: 300 });
  }, [value, progress]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      width: `${progress.value}%`,
    };
  });

  return (
    <View
      className={cn(
        'h-2 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-800',
        className,
        trackClassName
      )}
      {...props}
    >
      <Animated.View
        className={cn(
          'h-full rounded-full bg-primary-500 dark:bg-primary-400',
          fillClassName
        )}
        style={animatedStyle}
      />
    </View>
  );
}

