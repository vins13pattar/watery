# 📦 Install expo-background-task

## ⚠️ Important: App is Running with Temporary Code

Your app is currently running with **temporary placeholder code** for background tasks. The deprecated `expo-background-fetch` has been removed, but `expo-background-task` hasn't been installed yet.

**Current Status:**
- ❌ Background task registration is disabled (commented out)
- ✅ App can run without errors
- ✅ All other features work normally
- ⚠️ Background sync and weather updates won't work until you complete installation

## 🚀 Install in 3 Steps

### Step 1: Install the Package

```bash
npx expo install expo-background-task
```

### Step 2: Uncomment the Code

Open `/Users/vinod/Projects/watery/lib/tasks/backgroundTasks.ts` and:

1. **Line 3**: Uncomment the import
```typescript
// Change this:
// import * as BackgroundTask from 'expo-background-task';

// To this:
import * as BackgroundTask from 'expo-background-task';
```

2. **Lines 13-17**: Remove the temporary enum
```typescript
// DELETE these lines:
enum BackgroundTaskResult {
  NewData = 1,
  NoData = 2,
  Failed = 3,
}
```

3. **Lines 43-45**: Uncomment the return statement
```typescript
// Change this:
// return BackgroundTask.BackgroundTaskResult.NewData;
return BackgroundTaskResult.NewData;

// To this:
return BackgroundTask.BackgroundTaskResult.NewData;
```

4. **Lines 48-50**: Uncomment the error return
```typescript
// Change this:
// return BackgroundTask.BackgroundTaskResult.Failed;
return BackgroundTaskResult.Failed;

// To this:
return BackgroundTask.BackgroundTaskResult.Failed;
```

5. **Lines 92-95**: Uncomment the registration
```typescript
// Change this:
// await BackgroundTask.registerTaskAsync(BACKGROUND_FETCH_TASK, {
//   minimumInterval: 15 * 60,
// });

// To this:
await BackgroundTask.registerTaskAsync(BACKGROUND_FETCH_TASK, {
  minimumInterval: 15 * 60,
});
```

6. **Lines 109-110**: Uncomment the unregistration
```typescript
// Change this:
// await BackgroundTask.unregisterTaskAsync(BACKGROUND_FETCH_TASK);

// To this:
await BackgroundTask.unregisterTaskAsync(BACKGROUND_FETCH_TASK);
```

### Step 3: Rebuild the App

```bash
# Clean and rebuild
npx expo prebuild --clean

# For iOS
cd ios && pod install && cd ..
npx expo run:ios

# For Android
npx expo run:android
```

## ✅ Quick Installation Script

Or simply run this one-liner:

```bash
npx expo install expo-background-task && npm install
```

Then uncomment the TODOs in `lib/tasks/backgroundTasks.ts` and rebuild!

## 🎯 What This Enables

Once installed, background tasks will:
- 🌤️ Update weather data automatically
- ☁️ Sync your hydration data to the cloud
- ⏰ Run every 15 minutes (minimum)
- 🔋 Use battery-efficient platform APIs

## 📚 More Info

See `BACKGROUND_TASK_MIGRATION.md` for complete details about the migration.

---

**Your app works fine without this for now!** Install when you're ready to enable background features. ✨

