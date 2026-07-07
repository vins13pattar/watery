import * as React from 'react';
import { View, Text } from 'react-native';
import * as Haptics from 'expo-haptics';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

export interface CelebrationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  message: string;
  icon?: string;
}

export function CelebrationModal({
  open,
  onOpenChange,
  title,
  message,
  icon = '🎉',
}: CelebrationModalProps) {
  const scale = useSharedValue(0);
  const rotation = useSharedValue(0);

  React.useEffect(() => {
    if (open) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      scale.value = withSpring(1, { damping: 10, stiffness: 100 });
      rotation.value = withRepeat(
        withTiming(360, { duration: 2000 }),
        -1,
        false
      );
    } else {
      scale.value = 0;
      rotation.value = 0;
    }
  }, [open, rotation, scale]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { scale: scale.value },
        {
          rotate: `${rotation.value}deg`,
        },
      ],
    };
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <View className="items-center">
            <Animated.View style={animatedStyle}>
              <Text className="text-6xl">{icon}</Text>
            </Animated.View>
            <DialogTitle className="mt-4 text-center text-2xl">
              {title}
            </DialogTitle>
            <DialogDescription className="mt-2 text-center text-base">
              {message}
            </DialogDescription>
          </View>
        </DialogHeader>
        <View className="mt-6">
          <Button onPress={() => onOpenChange(false)} variant="default">
            Awesome!
          </Button>
        </View>
      </DialogContent>
    </Dialog>
  );
}

