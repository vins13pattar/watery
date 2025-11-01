import * as React from 'react';
import { TextInput, View, Text, type TextInputProps } from 'react-native';
import { cn } from '@/lib/utils';

export interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  className?: string;
  inputClassName?: string;
}

export function Input({
  label,
  error,
  className,
  inputClassName,
  ...props
}: InputProps) {
  return (
    <View className={cn('w-full', className)}>
      {label && (
        <Text className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
          {label}
        </Text>
      )}
      <TextInput
        className={cn(
          'h-10 rounded-lg border border-gray-300 bg-white px-3 text-base text-gray-900',
          'dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100',
          'focus:border-primary-500 focus:ring-2 focus:ring-primary-500',
          error && 'border-red-500 focus:border-red-500 focus:ring-red-500',
          inputClassName
        )}
        placeholderTextColor="#9CA3AF"
        {...props}
      />
      {error && (
        <Text className="mt-1 text-sm text-red-600 dark:text-red-400">{error}</Text>
      )}
    </View>
  );
}

