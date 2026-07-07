# 📱 Home-Screen Widget Guide

Watery ships with an Android home-screen widget that shows today's hydration
progress and lets you log water with one tap — without opening the app.

## What the widget shows

- **Today's intake** vs. your daily goal (e.g. `1.2L / 2.5L`)
- **Progress bar** and percentage (celebrates 🎉 at 100%)
- **`+ 250ml` quick-add button** — logs a glass of water instantly, updates
  your streak and achievements, and refreshes the widget
- Tapping anywhere else on the widget opens the app

## How it works

The widget is built with
[`react-native-android-widget`](https://saleksovski.github.io/react-native-android-widget/),
which renders React components to native Android `RemoteViews`.

| Piece | File | Responsibility |
| --- | --- | --- |
| Widget UI | `components/widget/WaterProgressWidget.tsx` | Pure presentational component using widget primitives (`FlexWidget`, `TextWidget`) |
| Data bridge | `lib/services/widgetService.tsx` | Reads today's total + goal from SQLite and pushes updates via `requestWidgetUpdate` |
| Task handler | `lib/widgets/widget-task-handler.tsx` | Handles widget lifecycle events (added/update/resize/click) headlessly, including the quick-add action |
| Entry registration | `index.js` | Registers the task handler at app entry so widget events work even when the app is closed |
| Native config | `app.json` → `react-native-android-widget` plugin | Declares the `WaterProgress` widget (size, label, 30-minute update period) |

### Update triggers

The widget refreshes when:

1. **Water is logged in the app** (`useWaterIntake.addWater` calls `syncWidgetData`)
2. **The app launches** (root layout init)
3. **The quick-add button is tapped** on the widget itself
4. **Android's periodic update** fires (`updatePeriodMillis`, every 30 minutes)
5. **The background task runs** (`lib/tasks/backgroundTasks.ts`, ~every 15 minutes)

Because the task handler runs headless (no UI), it initializes the SQLite
database itself before reading or writing.

## Building & testing

Widgets require native code, so they don't work in Expo Go. Use a
development build:

```bash
# Generate native projects with the widget provider baked in
npx expo prebuild --platform android

# Build and run on a device/emulator
npx expo run:android
```

Then long-press your home screen → **Widgets** → find **Watery Progress**
and drag it onto the home screen.

To preview widget layouts during development without adding the widget to
the home screen, you can render the `WaterProgressWidget` inside
`WidgetPreview` from `react-native-android-widget` on a debug screen.

## iOS status

iOS widgets require a native WidgetKit extension written in SwiftUI, which
isn't covered by `react-native-android-widget`. The recommended path is
[`@bacons/apple-targets`](https://github.com/EvanBacon/expo-apple-targets)
with a shared App Group to pass data from the app to the widget. This is on
the roadmap; the data bridge (`getWidgetData()` in
`lib/services/widgetService.tsx`) is already platform-agnostic so an iOS
widget can reuse it.
