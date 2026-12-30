/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // App palette
        navy: { DEFAULT: "#14213d", soft: "#1e2f52" },
        gold: { DEFAULT: "#b8912f", light: "#d4b25a" },
        cream: { DEFAULT: "#f6f2e9", dark: "#ece6d8" },
        // shadcn-style semantic tokens
        background: "#f6f2e9",
        foreground: "#14213d",
        muted: "#ece6d8",
        "muted-foreground": "#6b7280",
        border: "rgba(20,33,61,0.10)",
        input: "rgba(20,33,61,0.12)",
        ring: "#b8912f",
        primary: "#14213d",
        "primary-foreground": "#f6f2e9",
        accent: "#b8912f",
        "accent-foreground": "#14213d",
        destructive: "#dc2626",
      },
      fontFamily: {
        serif: ["Cormorant Garamond", "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      borderRadius: {
        lg: "0.75rem",
        xl: "1rem",
      },
    },
  },
  plugins: [],
};
