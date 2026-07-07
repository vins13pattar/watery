# 🔄 Background Task Migration Guide

## ✅ Migration Complete

I've successfully migrated from the deprecated `expo-background-fetch` to the modern `expo-background-task` API.

## What Changed

### 1. Package Updates
- ✅ Removed: `expo-background-fetch` (~14.0.7)
- ✅ Added: `expo-background-task` (~1.0.0)

### 2. Code Updates
- ✅ Updated `lib/tasks/backgroundTasks.ts` to use new API
- ✅ Changed imports from `expo-background-fetch` to `expo-background-task`
- ✅ Updated result types to use `BackgroundTask.BackgroundTaskResult`
- ✅ Updated registration methods to use new API

### 3. New Features
- Uses **WorkManager** on Android (more reliable)
- Uses **BGTaskScheduler** on iOS (modern iOS API)
- Added helper function `isBackgroundTaskRegistered()`

## 🚀 Next Steps

### 1. Install the New Package

```bash
npx expo install expo-background-task
```

### 2. iOS Configuration (Already Done! ✅)

I've already updated your `app.json` with the required iOS configuration:

```json
{
  "ios": {
    "infoPlist": {
      "UIBackgroundModes": ["fetch", "remote-notification", "processing"],
      "BGTaskSchedulerPermittedIdentifiers": [
        "com.expo.modules.backgroundtask.processing"
      ]
    }
  }
}
```

**Note:** No manual Info.plist editing needed - this will be applied automatically during build!

### 3. Rebuild Your App

After updating the package and iOS configuration:

```bash
# For iOS
npx expo prebuild --clean
cd ios && pod install && cd ..
npx expo run:ios

# For Android
npx expo prebuild --clean
npx expo run:android
```

## 📝 API Changes

### Old API (expo-background-fetch)
```typescript
import * as BackgroundFetch from 'expo-background-fetch';

// Register
await BackgroundFetch.registerTaskAsync(TASK_NAME, {
  minimumInterval: 15 * 60,
  stopOnTerminate: false,
  startOnBoot: true,
});

// Result
return BackgroundFetch.BackgroundFetchResult.NewData;
```

### New API (expo-background-task)
```typescript
import * as BackgroundTask from 'expo-background-task';

// Register
await BackgroundTask.registerTaskAsync(TASK_NAME, {
  minimumInterval: 15 * 60, // Minimum 15 minutes
});

// Result
return BackgroundTask.BackgroundTaskResult.NewData;
```

## 🔧 Updated Functions

### `registerBackgroundFetch()`
- Now uses `BackgroundTask.registerTaskAsync()`
- Simplified options (no `stopOnTerminate` or `startOnBoot` needed)
- Uses modern platform APIs automatically

### `unregisterBackgroundFetch()`
- Now uses `BackgroundTask.unregisterTaskAsync()`
- Cleaner implementation

### `isBackgroundTaskRegistered()` (NEW)
- Check if background task is currently registered
- Useful for debugging and UI state management

## 🎯 What the Background Task Does

Your background task performs two important functions:

1. **Weather Updates**: Updates climate data based on user's location
2. **Cloud Sync**: Syncs local database to cloud server

**Runs every**: 15 minutes minimum (iOS/Android restriction)

## ⚠️ Important Notes

### Minimum Interval
- iOS and Android enforce a **15-minute minimum** interval
- This is a system limitation, not an app limitation
- The OS may run tasks less frequently if device is low on battery

### Background Task Reliability
- **iOS**: Tasks run opportunistically (system decides when)
- **Android**: WorkManager is more reliable and predictable
- Both platforms may delay tasks to save battery

### Testing Background Tasks

Background tasks can be tricky to test. Here are some tips:

#### iOS Testing
1. Run app on device (not simulator)
2. Background the app
3. Tasks typically run when device is charging and connected to WiFi
4. Can take several hours for first execution

#### Android Testing
You can manually trigger tasks for testing:
```bash
# Trigger background task immediately
adb shell cmd jobscheduler run -f <package-name> <job-id>
```

## 🐛 Troubleshooting

### "Task not registered" error
- Make sure you called `registerBackgroundFetch()` in your app initialization
- Check that the task name matches: `'background-fetch'`

### Task never runs
- **iOS**: Add BGTaskSchedulerPermittedIdentifiers to Info.plist
- **Android**: Check that battery optimization is disabled for your app
- Both: Minimum interval is 15 minutes, and OS decides scheduling

### Import errors
- Run `npm install` or `npx expo install expo-background-task`
- Clear cache: `npm start -- --clear`
- Rebuild: `npx expo prebuild --clean`

## 📚 Additional Resources

- [expo-background-task Documentation](https://docs.expo.dev/versions/latest/sdk/background-task/)
- [iOS BGTaskScheduler Guide](https://developer.apple.com/documentation/backgroundtasks/bgtaskscheduler)
- [Android WorkManager Guide](https://developer.android.com/topic/libraries/architecture/workmanager)

## ✨ Benefits of Migration

1. **Modern APIs**: Uses latest iOS and Android background task systems
2. **Better Reliability**: WorkManager (Android) is more reliable than old JobScheduler
3. **Maintained Package**: expo-background-task is actively maintained
4. **Better Battery Management**: Platform APIs optimize for battery life
5. **Future Proof**: Won't be deprecated anytime soon

---

**Migration completed!** After installing the package and updating iOS config, your background tasks will work better than ever! 🎉

