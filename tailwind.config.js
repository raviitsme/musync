/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        musync: {
          bg: "#180B30",
          darkSecondary: "#0D061F",
          violet: "#58289B",
          cyan: "#00F0FF",
          surface: "#FFFFFF",
          input: "#F0EDF6",
          ink: "#180B30",
          muted: "#6F6887",
        },
      },
    },
  },
  plugins: [],
};
