import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}"
  ],
  darkMode: ["class"],
  theme: {
    extend: {
      colors: {
        navy: "#11284C",
        gold: "#F7A713",
        sky: "#87ABCC",
        bronze: "#B19445",
        ink: "#0B1D36",
        cream: "#F4EFE4"
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "sans-serif"],
        body: ["var(--font-manrope)", "sans-serif"]
      },
      boxShadow: {
        premium: "0 24px 80px rgba(17, 40, 76, 0.18)"
      }
    }
  },
  plugins: []
};

export default config;
