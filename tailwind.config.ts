import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Vazirmatn", "sans-serif"],
      },
      colors: {
        primary: "#7C5CFC",
        "primary-dark": "#3E2CB0",
        income: "#05CD99",
        expense: "#FF6B6B",
        ink: "#EEF1FB",
        muted: "#8B93B8",
        surface: {
          from: "#0a0c22",
          via: "#12153a",
          to: "#1c1454",
          card: "#151936",
          tooltip: "#1a1f45",
        },
      },
      backgroundImage: {
        "app-gradient": "linear-gradient(160deg, #0a0c22 0%, #12153a 55%, #1c1454 100%)",
        "primary-gradient": "linear-gradient(90deg, #7C5CFC, #3E2CB0)",
      },
      boxShadow: {
        primary: "0 8px 24px rgba(124,92,252,0.27)",
      },
    },
  },
  plugins: [],
} satisfies Config;
