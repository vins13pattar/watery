# 💧 Watery - Water Intake Tracking App

A beautiful, gamified water intake tracking app built with Expo React Native. Stay hydrated with fun streaks, achievements, and insights powered by real-time weather data.

![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)
![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![WatermelonDB](https://img.shields.io/badge/WatermelonDB-FF6B9D?style=for-the-badge)

## ✨ Features

### 🎯 Core Functionality
- **Easy Water Logging**: Quick-add buttons and manual input for tracking water intake
- **Smart Goal Calculation**: Personalized daily water goals based on weight, height, age, activity level, and climate
- **Offline-First**: Works completely offline with WatermelonDB for data persistence
- **Climate-Aware**: Automatic water goal adjustments based on local weather via OpenWeather API
- **Background Sync**: Automatic data synchronization even when the app is closed

### 🎮 Gamification
- **Streak Tracking**: Build daily streaks with visual fire indicators
- **Achievement Badges**: Unlock badges for milestones (7-day streak, perfect week, hydration master)
- **XP & Leveling**: Earn experience points and level up to unlock new themes
- **Weekly Challenges**: Participate in weekly hydration challenges
- **Celebration Animations**: Enjoy confetti and haptic feedback on milestones

### 📊 Analytics & Reports
- **Daily Progress**: Visualize your daily water intake with animated charts
- **Trend Analysis**: View weekly and monthly trends
- **Heat Map Calendar**: See your hydration consistency at a glance
- **Statistics Dashboard**: Track your average intake, best streak, and total water consumed
- **Anonymous Comparison**: Compare your habits with similar users in your demographic
- **Percentile Rankings**: See where you rank among similar users

### 🎨 User Experience
- **Beautiful UI**: Modern, water-themed design with smooth animations
- **Dark Mode**: Full dark mode support
- **Responsive**: Works seamlessly on phones, tablets, laptops, and desktops
- **Haptic Feedback**: Tactile responses for better engagement
- **Smart Notifications**: Customizable hydration reminders

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator (for macOS) or Android Studio (for Android development)
- OpenWeather API key ([Get one here](https://openweathermap.org/api))

### Installation

1. Clone the repository
   ```bash
   git clone https://github.com/yourusername/watery.git
   cd watery
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Set up environment variables
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your OpenWeather API key:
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
   - Scan QR code with Expo Go app on your device

## 📱 Platform Support

- ✅ iOS
- ✅ Android
- ✅ Web
- ✅ Tablet (iOS & Android)
- ✅ Desktop (via web)

## 🏗️ Architecture

- **Framework**: Expo React Native with Expo Router
- **Database**: WatermelonDB (offline-first with sync capabilities)
- **Styling**: NativeWind (Tailwind CSS for React Native)
- **Components**: Custom shadcn-style component library
- **State Management**: React Hooks + WatermelonDB Observables
- **Charts**: Victory Native
- **Animations**: React Native Reanimated

## 📁 Project Structure

```
app/                    # Expo Router app directory
├── (tabs)/            # Tab navigation screens
├── onboarding/        # Onboarding flow
└── settings/          # Settings screens

lib/
├── db/                # WatermelonDB database setup
│   └── models/        # Database models
├── services/          # Business logic services
├── hooks/             # Custom React hooks
├── utils/             # Utility functions
└── api/               # API client configuration

components/
├── ui/                # Base UI components
├── water/             # Water tracking components
├── gamification/      # Gamification components
├── reports/           # Analytics components
└── profile/           # Profile components
```

## 🔧 Configuration

### OpenWeather API Setup

1. Sign up at [OpenWeatherMap](https://openweathermap.org/api)
2. Get your free API key
3. Add it to `.env` as `EXPO_PUBLIC_OPENWEATHER_API_KEY`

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
- [WatermelonDB](https://nozbe.github.io/WatermelonDB/) for the reactive database
- [NativeWind](https://www.nativewind.dev/) for Tailwind CSS support
- [OpenWeather](https://openweathermap.org/) for weather data

## 📝 Roadmap

- [ ] Widget support (iOS & Android)
- [ ] Apple Health / Google Fit integration
- [ ] Social features (friends, challenges)
- [ ] Custom themes and personalization
- [ ] Advanced analytics with AI insights
- [ ] Multi-language support

## 💬 Support

If you encounter any issues or have questions, please [open an issue](https://github.com/yourusername/watery/issues) on GitHub.

---

Made with 💧 and ❤️ by the Watery team
