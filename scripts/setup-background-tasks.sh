#!/bin/bash

# Background Task Migration Setup Script
# This script helps set up expo-background-task after migration

echo "🔄 Setting up expo-background-task..."
echo ""

# Install the new package
echo "📦 Installing expo-background-task..."
npx expo install expo-background-task

echo ""
echo "✅ Package installed!"
echo ""

# Check if iOS Info.plist exists
if [ -d "ios" ]; then
    echo "📱 iOS project detected"
    echo ""
    echo "⚠️  MANUAL STEP REQUIRED:"
    echo "Add the following to your ios/<YourApp>/Info.plist file:"
    echo ""
    echo "<key>BGTaskSchedulerPermittedIdentifiers</key>"
    echo "<array>"
    echo "  <string>com.expo.modules.backgroundtask.processing</string>"
    echo "</array>"
    echo ""
    echo "Then run:"
    echo "  cd ios && pod install && cd .."
    echo ""
else
    echo "📱 No iOS directory found (managed workflow)"
    echo "Background tasks will be configured automatically on build"
    echo ""
fi

echo "🎉 Setup complete!"
echo ""
echo "Next steps:"
echo "1. If using bare workflow, update iOS Info.plist (see above)"
echo "2. Run 'npm install' to update lock file"
echo "3. Rebuild your app:"
echo "   - iOS: npx expo run:ios"
echo "   - Android: npx expo run:android"
echo ""
echo "📚 See BACKGROUND_TASK_MIGRATION.md for full details"

