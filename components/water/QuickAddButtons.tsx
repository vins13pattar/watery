import * as React from 'react';
import { View, Pressable, Text } from 'react-native';
import * as Haptics from 'expo-haptics';
import { GLASS_SIZES } from '@/constants/glassSizes';
import { formatWaterAmount } from '@/lib/utils/calculations';
import { cn } from '@/lib/utils';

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
      <Text className="mb-3 text-sm font-semibold text-gray-700 dark:text-gray-300">
        Quick Add
      </Text>
      <View className="flex-row flex-wrap gap-3 tablet:gap-4">
        {GLASS_SIZES.map((glass) => (
          <Pressable
            key={glass.id}
            onPress={() => handleAddWater(glass.amountMl, glass.id)}
            className={cn(
              'flex-1 min-w-[100px] tablet:min-w-[140px] desktop:min-w-[160px]',
              'items-center justify-center rounded-xl border-2',
              'border-primary-300 bg-primary-50 p-4 tablet:p-5',
              'active:bg-primary-100 dark:border-primary-700 dark:bg-primary-900/30',
              'dark:active:bg-primary-900/50'
            )}
          >
            <Text className="mb-1 text-2xl">💧</Text>
            <Text className="text-sm font-semibold text-primary-700 dark:text-primary-300">
              {formatWaterAmount(glass.amountMl)}
            </Text>
            <Text className="text-xs text-primary-600 dark:text-primary-400">
              {glass.name}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

