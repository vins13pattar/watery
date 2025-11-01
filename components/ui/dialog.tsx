import * as React from 'react';
import { Modal, View, Text, Pressable, ScrollView, type ModalProps } from 'react-native';
import { cn } from '@/lib/utils';

export interface DialogProps extends ModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
}

export function Dialog({ open, onOpenChange, children, ...props }: DialogProps) {
  return (
    <Modal
      visible={open}
      transparent
      animationType="fade"
      onRequestClose={() => onOpenChange(false)}
      {...props}
    >
      <View className="flex-1 items-center justify-center bg-black/50 p-4">
        <Pressable
          className="absolute inset-0"
          onPress={() => onOpenChange(false)}
        />
        <View className="w-full max-w-sm">{children}</View>
      </View>
    </Modal>
  );
}

export interface DialogContentProps {
  children: React.ReactNode;
  className?: string;
}

export function DialogContent({ children, className }: DialogContentProps) {
  return (
    <View
      className={cn(
        'rounded-xl bg-white p-6 shadow-lg dark:bg-gray-900',
        className
      )}
    >
      <ScrollView>{children}</ScrollView>
    </View>
  );
}

export interface DialogHeaderProps {
  children: React.ReactNode;
  className?: string;
}

export function DialogHeader({ children, className }: DialogHeaderProps) {
  return <View className={cn('mb-4', className)}>{children}</View>;
}

export interface DialogTitleProps {
  children: React.ReactNode;
  className?: string;
}

export function DialogTitle({ children, className }: DialogTitleProps) {
  return (
    <Text
      className={cn(
        'text-xl font-semibold text-gray-900 dark:text-gray-100',
        className
      )}
    >
      {children}
    </Text>
  );
}

export interface DialogDescriptionProps {
  children: React.ReactNode;
  className?: string;
}

export function DialogDescription({ children, className }: DialogDescriptionProps) {
  return (
    <Text className={cn('text-sm text-gray-600 dark:text-gray-400', className)}>
      {children}
    </Text>
  );
}

export interface DialogFooterProps {
  children: React.ReactNode;
  className?: string;
}

export function DialogFooter({ children, className }: DialogFooterProps) {
  return (
    <View className={cn('mt-4 flex-row justify-end gap-2', className)}>
      {children}
    </View>
  );
}

