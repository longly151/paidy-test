/** @type {import('tailwindcss').Config} */

const lightTheme = require("./src/core/themes/config/default/light.json");

module.exports = {
  // NOTE: Update this to include the paths to all of your component files.
  content: ["./App.tsx", "./src/*.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  darkMode: "class",
  theme: {
    extend: {
      colors: Object.keys(lightTheme.colors).reduce(
        (result, currentKey) => {
          result[currentKey] = `var(--color-${currentKey})`;
          return result;
        },
        {}
      ),
      spacing: {
        DEFAULT: '16px',
      },
    },
  },
  plugins: [
    // 🚨 Make sure to list react-native-reanimated/plugin last! 🚨
    "react-native-reanimated/plugin",
  ],
};
