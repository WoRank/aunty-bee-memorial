/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: "#14213d", soft: "#1e2f52" },
        gold: { DEFAULT: "#b8912f", light: "#d4b25a" },
        cream: { DEFAULT: "#f6f2e9", dark: "#ece6d8" },
        ink: "#1a1a1a",
      },
      fontFamily: {
        serif: ["Cormorant Garamond", "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
