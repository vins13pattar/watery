# 💧 Watery - Water Intake Tracking App

A beautiful, gamified water intake tracking app built with Expo React Native. Stay hydrated with fun streaks, achievements, insights powered by real-time weather data — and a home-screen widget for one-tap logging.

![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)
![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![SQLite](https://img.shields.io/badge/Expo_SQLite-003B57?style=for-the-badge&logo=sqlite&logoColor=white)

## 📸 Screenshots

| Onboarding | Home | Quick Add | Achievement Unlocked |
| :---: | :---: | :---: | :---: |
| ![Onboarding](docs/screenshots/onboarding.png) | ![Home](docs/screenshots/home.png) | ![Quick Add](docs/screenshots/quick-add.png) | ![Celebration](docs/screenshots/celebration.png) |

| Reports | Achievements | Profile | Dark Mode |
| :---: | :---: | :---: | :---: |
| ![Reports](docs/screenshots/reports.png) | ![Achievements](docs/screenshots/achievements.png) | ![Profile](docs/screenshots/profile.png) | ![Dark Mode](docs/screenshots/home-dark.png) |

## 🌐 Live Demo (GitHub Pages)

The repo ships with a workflow ([`deploy-pages.yml`](.github/workflows/deploy-pages.yml)) that
builds the web app and deploys it to GitHub Pages on every push to `main`.

**One-time setup:** in the repo go to **Settings → Pages** and set **Source** to
**GitHub Actions**. After the next push to `main` (or a manual run of the
*Deploy web demo to GitHub Pages* workflow), the demo will be live at:

**https://vins13pattar.github.io/watery/**

The workflow handles the Pages subpath (`baseUrl`) and injects
[`coi-serviceworker`](https://github.com/gzuidhof/coi-serviceworker) so
expo-sqlite's wasm build gets the cross-origin isolation it needs — GitHub
Pages can't send COOP/COEP headers itself.

## ✨ Features

### 🎯 Core Functionality
- **Easy Water Logging**: Quick-add buttons and manual input for tracking water intake
- **Home-Screen Widget** (Android): See today's progress and log 250ml with one tap — without opening the app ([widget guide](docs/WIDGET.md))
- **Smart Goal Calculation**: Personalized daily water goals based on weight, height, age, activity level, and climate
- **Offline-First**: Works completely offline with Expo SQLite for data persistence
- **Climate-Aware**: Automatic water goal adjustments based on local weather via OpenWeather API
- **Background Sync**: Periodic background task (WorkManager on Android, BGTaskScheduler on iOS) keeps weather, cloud sync, and the widget up to date

### 🎮 Gamification
- **Streak Tracking**: Build daily streaks with visual fire indicators
- **Achievement Badges**: Unlock badges for milestones (7-day streak, perfect week, hydration master)
- **XP & Leveling**: Earn experience points and level up
- **Celebration Animations**: Enjoy confetti and haptic feedback on milestones

### 📊 Analytics & Reports
- **Daily Progress**: Visualize your daily water intake with animated charts
- **Trend Analysis**: View weekly and monthly trends
- **Heat Map Calendar**: See your hydration consistency at a glance
- **Statistics Dashboard**: Track your average intake, best streak, and total water consumed
- **Anonymous Comparison**: Compare your habits with similar users in your demographic (requires cloud sync)

### 🎨 User Experience
- **Beautiful UI**: Modern, water-themed design with smooth animations
- **Dark Mode**: Full dark mode support
- **Responsive**: Works seamlessly on phones, tablets, laptops, and desktops
- **Haptic Feedback**: Tactile responses for better engagement
- **Smart Notifications**: Customizable daily hydration reminders

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- iOS Simulator (macOS) or Android Studio (for Android development)
- OpenWeather API key ([Get one here](https://openweathermap.org/api)) — optional, for weather-based goals

### Installation

1. Clone the repository
   ```bash
   git clone https://github.com/vins13pattar/watery.git
   cd watery
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Set up environment variables (optional)

   Create a `.env` file with your OpenWeather API key:
   ```
   EXPO_PUBLIC_OPENWEATHER_API_KEY=your_api_key_here
   EXPO_PUBLIC_CLOUD_API_URL=https://your-api-url.com (optional)
   EXPO_PUBLIC_CLOUD_API_KEY=your_cloud_api_key (optional)
   ```

4. Start the development server
   ```bash
   npx expo start
   ```

5. Run on your preferred platform
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Press `w` for web browser

> **Note:** The home-screen widget and background tasks use native code, so
> they require a development build (`npx expo run:android` / `npx expo run:ios`)
> rather than Expo Go. Everything else works in Expo Go.

### Useful scripts

| Command | What it does |
| --- | --- |
| `npm start` | Start the Expo dev server |
| `npm run android` | Build & run the Android dev build (includes widget) |
| `npm run ios` | Build & run the iOS dev build |
| `npm run web` | Run in the browser |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check (`tsc --noEmit`) |

## 📱 Platform Support

- ✅ iOS
- ✅ Android (incl. home-screen widget)
- ✅ Web
- ✅ Tablet (iOS & Android)
- ✅ Desktop (via web)

## 🏗️ Architecture

- **Framework**: Expo (SDK 57) with Expo Router
- **Database**: Expo SQLite (offline-first, works on iOS/Android/web via wasm)
- **Styling**: NativeWind (Tailwind CSS for React Native)
- **Components**: Custom shadcn-style component library
- **State Management**: React hooks + repository/service layers over SQLite
- **Charts**: Victory Native
- **Animations**: React Native Reanimated
- **Widget**: react-native-android-widget (JSX-rendered Android RemoteViews)
- **Background work**: expo-background-task + expo-task-manager

## 📁 Project Structure

```
app/                    # Expo Router app directory
├── (tabs)/            # Tab navigation screens (home, reports, achievements, profile)
├── onboarding/        # Onboarding flow
└── settings/          # Settings screens

lib/
├── db/                # Expo SQLite setup, types, and repositories
│   └── repositories/  # Data access (users, intakes, streaks, achievements)
├── services/          # Business logic (water, streaks, weather, widget, sync…)
├── hooks/             # Custom React hooks
├── tasks/             # Background task definitions
├── widgets/           # Widget task handler (headless)
├── utils/             # Utility functions
└── api/               # Cloud API client

components/
├── ui/                # Base UI components
├── water/             # Water tracking components
├── gamification/      # Gamification components
├── reports/           # Analytics components
├── profile/           # Profile components
└── widget/            # Home-screen widget UI (widget primitives only)

docs/
├── WIDGET.md          # Home-screen widget guide
└── archive/           # Historical migration/design notes

index.js               # App entry: expo-router + widget task handler registration
```

## 🔧 Configuration

### OpenWeather API Setup

1. Sign up at [OpenWeatherMap](https://openweathermap.org/api)
2. Get your free API key
3. Add it to `.env` as `EXPO_PUBLIC_OPENWEATHER_API_KEY`

Without a key the app still works — it just skips weather-based goal adjustments.

### Home-Screen Widget

The Android widget is configured via the `react-native-android-widget` config
plugin in `app.json` and documented in [docs/WIDGET.md](docs/WIDGET.md).
After changing widget configuration, regenerate native projects:

```bash
npx expo prebuild --platform android
npx expo run:android
```

### Cloud Sync (Optional)

To enable cloud sync and anonymous comparison:
1. Set up your backend API
2. Add `EXPO_PUBLIC_CLOUD_API_URL` to `.env`
3. Add `EXPO_PUBLIC_CLOUD_API_KEY` for authentication

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [Expo](https://expo.dev/) for the amazing framework
- [NativeWind](https://www.nativewind.dev/) for Tailwind CSS support
- [react-native-android-widget](https://saleksovski.github.io/react-native-android-widget/) for widget rendering
- [OpenWeather](https://openweathermap.org/) for weather data

## 📝 Roadmap

- [x] Widget support (Android)
- [ ] Widget support (iOS via WidgetKit / expo-apple-targets)
- [ ] Apple Health / Google Fit integration
- [ ] Social features (friends, challenges)
- [ ] Custom themes and personalization
- [ ] Advanced analytics with AI insights
- [ ] Multi-language support

## 💬 Support

If you encounter any issues or have questions, please [open an issue](https://github.com/vins13pattar/watery/issues) on GitHub.

---

Made with 💧 and ❤️ by the Watery team
