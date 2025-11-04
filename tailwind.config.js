/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        surface: {
          DEFAULT: "#0b0f13",
          100: "#0f141a",
          200: "#121922"
        },
        primary: {
          DEFAULT: "#60a5fa"
        }
      }
    },
  },
  plugins: [],
};
