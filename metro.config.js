// Learn more https://docs.expo.dev/guides/customizing-metro
const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require('nativewind/metro');

const config = getDefaultConfig(__dirname);

// Ensure .native.js extensions are checked before .js for React Native platforms
// Metro already handles this, but we ensure native extensions are in the list
if (!config.resolver.sourceExts.includes('native.js')) {
  config.resolver.sourceExts = ['native.js', 'native.tsx', 'native.ts', ...config.resolver.sourceExts];
}

// Block Node.js specific SQLite adapter code from being bundled
config.resolver.blockList = [
  ...(config.resolver.blockList || []),
  // Block the Node.js SQLite adapter that requires better-sqlite3
  /.*\/@nozbe\/watermelondb\/adapters\/sqlite\/sqlite-node\/.*/,
];

// Provide empty module stub for better-sqlite3 (Node.js only, not available in React Native/Expo)
// Also stub out the sqlite-node DatabaseBridge that makeDispatcher tries to import
const defaultResolver = require('metro-resolver');
config.resolver.resolveRequest = (context, moduleName, platform) => {
  // Prevent bundling better-sqlite3 (Node.js only)
  if (moduleName === 'better-sqlite3') {
    return {
      type: 'empty',
    };
  }
  
  // For makeDispatcher directory imports, explicitly use native version on React Native platforms
  // Metro should handle this automatically, but we ensure it here
  if (platform && platform !== 'web' && 
      (moduleName.includes('makeDispatcher') || moduleName.endsWith('/makeDispatcher'))) {
    // If it's a directory import like ./makeDispatcher, append /index.native
    const nativeModuleName = moduleName.replace(/\/makeDispatcher$/, '/makeDispatcher/index.native');
    
    // Try to resolve the native version first
    try {
      return defaultResolver.resolve(context, nativeModuleName, platform);
    } catch (e) {
      // If that fails, try the original path - Metro should handle it
    }
  }
  
  // Stub the sqlite-node DatabaseBridge import when it tries to resolve
  // This handles relative imports like ../sqlite-node/DatabaseBridge
  if (moduleName.includes('sqlite-node/DatabaseBridge') || 
      moduleName.includes('sqlite-node\\DatabaseBridge')) {
    return {
      type: 'empty',
    };
  }
  
  // Fix for @react-native/virtualized-lists resolution issue
  // Metro sometimes looks in react-native/node_modules/@react-native/ but the package is hoisted to root
  if (moduleName === '@react-native/virtualized-lists') {
    try {
      // Try to resolve from root node_modules first
      const rootResolve = defaultResolver.resolve(
        { ...context, resolveRequest: undefined },
        moduleName,
        platform
      );
      if (rootResolve) {
        return rootResolve;
      }
    } catch (e) {
      // Fall through to default resolver
    }
  }
  
  // Use Metro's default resolver (which will prefer .native.js files automatically)
  // For React Native platforms, Metro will automatically use index.native.js over index.js
  return defaultResolver.resolve(context, moduleName, platform);
};

module.exports = withNativeWind(config, { input: './global.css' });

