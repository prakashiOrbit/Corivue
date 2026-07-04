module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./'],
        alias: {
          '@': './src',
          '@app': './src/app',
          '@screens': './src/screens',
          '@components': './src/components',
          '@features': './src/features',
          '@services': './src/services',
          '@hooks': './src/hooks',
          '@store': './src/store',
          '@types': './src/types',
          '@theme': './src/theme',
          '@utils': './src/utils',
        },
      },
    ],
    // Must be listed LAST (react-native-worklets requirement).
    'react-native-worklets/plugin',
  ],
};
