module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      // Decorators support (required for WatermelonDB)
      ['@babel/plugin-proposal-decorators', { legacy: true }],
      // Class properties support (required for web, recommended for all platforms)
      // Note: @babel/plugin-transform-class-properties is the modern version, but proposal version still works
      ['@babel/plugin-proposal-class-properties', { loose: true }],
      // Transform runtime (for async/await and helpers, already in expo preset but explicit for web)
      [
        '@babel/plugin-transform-runtime',
        {
          helpers: true,
          regenerator: true,
        },
      ],
    ],
  };
};

