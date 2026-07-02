import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./constants/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0B1F3A",
          light: "#13294F",
          dark: "#071527",
        },
        blue: {
          DEFAULT: "#1A36A8",
          light: "#2A4BC8",
          dark: "#102370",
        },
        teal: {
          DEFAULT: "#0E7C7B",
          light: "#129E9D",
        },
        cream: "#F7F8FA",
      },
      fontFamily: {
        display: ["var(--font-sora)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(11,31,58,0.06), 0 2px 8px rgba(11,31,58,0.06)",
        cardHover: "0 4px 14px rgba(11,31,58,0.14)",
      },
    },
  },
  plugins: [],
};

export default config;
