import Animated from 'react-native-reanimated';
import { cssInterop } from 'nativewind';

// Register Reanimated components with NativeWind so `className` works on
// them across all platforms (without this, classes are silently dropped on
// web and animated fills/overlays lose their positioning and colors).
cssInterop(Animated.View, { className: 'style' });
cssInterop(Animated.Text, { className: 'style' });
cssInterop(Animated.ScrollView, { className: 'style' });
