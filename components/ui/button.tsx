import * as React from 'react';
import { Pressable, Text, View, type PressableProps } from 'react-native';
import { cn } from '@/lib/utils';

export interface ButtonProps extends PressableProps {
  variant?: 'default' | 'outline' | 'ghost' | 'destructive';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  className?: string;
}

export function Button({
  variant = 'default',
  size = 'md',
  children,
  className,
  disabled,
  ...props
}: ButtonProps) {
  const baseStyles = 'items-center justify-center rounded-lg font-medium';
  
  const variantStyles = {
    default: 'bg-primary-500 active:bg-primary-600',
    outline: 'border-2 border-primary-500 bg-transparent active:bg-primary-50',
    ghost: 'bg-transparent active:bg-primary-100',
    destructive: 'bg-red-500 active:bg-red-600',
  };

  const sizeStyles = {
    sm: 'px-3 py-1.5',
    md: 'px-4 py-2',
    lg: 'px-6 py-3',
  };

  const textVariantStyles = {
    default: 'text-white',
    outline: 'text-primary-500',
    ghost: 'text-primary-500',
    destructive: 'text-white',
  };

  const textSizeStyles = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
  };

  return (
    <Pressable
      className={cn(
        baseStyles,
        variantStyles[variant],
        sizeStyles[size],
        disabled && 'opacity-50',
        className
      )}
      disabled={disabled}
      {...props}
    >
      <Text
        className={cn(
          'font-semibold',
          textVariantStyles[variant],
          textSizeStyles[size]
        )}
      >
        {children}
      </Text>
    </Pressable>
  );
}

