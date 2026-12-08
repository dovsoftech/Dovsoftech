import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#0F9D58",
          light: "#4ADE9A",
          dark: "#0B7A43",
        },
        coral: "#FF6B5E",
        gold: "#F5B82E",
        night: {
          DEFAULT: "#0B2545",
          dark: "#071A33",
        },
      },
      fontFamily: {
        heading: ["var(--font-sora)", "sans-serif"],
        sans: ["var(--font-inter)", "sans-serif"],
      },
      boxShadow: {
        card: "0 4px 20px -4px rgb(11 37 69 / 0.15)",
        "card-hover": "0 16px 40px -8px rgb(11 37 69 / 0.28)",
        "card-dark": "0 4px 24px -4px rgb(0 0 0 / 0.5)",
      },
    },
  },
  plugins: [],
};

export default config;
