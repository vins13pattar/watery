import 'expo-router/entry';

import { Platform } from 'react-native';

// Register the home-screen widget task handler (Android only).
// This must happen in the entry file so widget events can be handled
// even when the app UI is not running (headless JS).
if (Platform.OS === 'android') {
  const { registerWidgetTaskHandler } = require('react-native-android-widget');
  const { widgetTaskHandler } = require('./lib/widgets/widget-task-handler');
  registerWidgetTaskHandler(widgetTaskHandler);
}
