import { GLASS_SIZES } from '@/constants/glassSizes';
import { cn } from '@/lib/utils';
import { cssInterop } from 'nativewind';
import { formatWaterAmount } from '@/lib/utils/calculations';
import * as Haptics from 'expo-haptics';
import * as React from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);
// Register with NativeWind so className works on this animated component on all platforms
cssInterop(AnimatedPressable, { className: 'style' });

export interface QuickAddButtonsProps {
  onAddWater: (amountMl: number, glassSizeId?: string) => void;
  className?: string;
}

export function QuickAddButtons({ onAddWater, className }: QuickAddButtonsProps) {
  const handleAddWater = (amountMl: number, glassSizeId?: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onAddWater(amountMl, glassSizeId);
  };

  return (
    <View className={cn('w-full', className)}>
      <Text className="mb-5 text-xl font-black text-gray-900 dark:text-gray-100">
        Quick Add
      </Text>
      <View className="flex-row flex-wrap gap-3">
        {GLASS_SIZES.map((glass, index) => (
          <GlassButton
            key={glass.id}
            glass={glass}
            index={index}
            onPress={() => handleAddWater(glass.amountMl, glass.id)}
          />
        ))}
      </View>
    </View>
  );
}

function GlassButton({
  glass,
  index,
  onPress,
}: {
  glass: typeof GLASS_SIZES[0];
  index: number;
  onPress: () => void;
}) {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(0);

  React.useEffect(() => {
    opacity.set(withDelay(index * 50, withTiming(1, { duration: 300 })));
  }, [index, opacity]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.get() }],
    opacity: opacity.get(),
  }));

  const handlePressIn = () => {
    scale.set(withSpring(0.95, { damping: 15, stiffness: 300 }));
  };

  const handlePressOut = () => {
    scale.set(
      withSequence(
        withSpring(1.05, { damping: 15, stiffness: 300 }),
        withSpring(1, { damping: 15, stiffness: 300 })
      )
    );
  };

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[animatedStyle, { width: '47%' }]}
      className={cn(
        'items-center justify-center rounded-2xl border-2',
        'border-cyan-500 bg-cyan-100',
        'py-5 px-4 shadow-lg shadow-cyan-300/40',
        'dark:border-cyan-700/60 dark:bg-cyan-900/40',
        'dark:shadow-cyan-900/30',
        'active:border-cyan-600 active:bg-cyan-200',
        'dark:active:border-cyan-600 dark:active:bg-cyan-900/60'
      )}
    >
      <View className="mb-3 h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-cyan-200 to-blue-200 shadow-inner dark:from-cyan-800/50 dark:to-blue-800/50">
        <Text className="text-3xl">💧</Text>
      </View>
      <Text className="text-2xl font-black text-cyan-900 dark:text-cyan-100">
        {formatWaterAmount(glass.amountMl)}
      </Text>
      <Text className="mt-1 text-sm font-semibold text-cyan-800 dark:text-cyan-300">
        {glass.name}
      </Text>
    </AnimatedPressable>
  );
}

