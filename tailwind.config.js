/** @type {import('tailwindcss').Config} */

const theme = require("./src/core/themes/config/index");

module.exports = {
  // NOTE: Update this to include the paths to all of your component files.
  content: ["./App.tsx", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  darkMode: "class",
  theme,
  plugins: [
    // 🚨 Make sure to list react-native-reanimated/plugin last! 🚨
    "react-native-reanimated/plugin",
  ],
};
