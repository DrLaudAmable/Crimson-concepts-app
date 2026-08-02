import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        cream: "#faf6f0",
        paper: "#ffffff",
        ink: "#141110",
        crimson: {
          DEFAULT: "#a4293a",
          dark: "#7c1f2b",
          light: "#c65468",
          tint: "#fbecee"
        },
        line: "#ece4d8",
        muted: "#8a8078"
      },
      fontFamily: {
        display: ["var(--font-manrope)", "sans-serif"],
        sans: ["var(--font-manrope)", "sans-serif"],
        mono: ["var(--font-plexmono)", "monospace"]
      },
      borderRadius: {
        pill: "999px",
        card: "22px"
      },
      boxShadow: {
        card: "0 8px 30px -12px rgba(20,17,16,0.12)",
        pill: "0 10px 24px -10px rgba(164,41,58,0.35)"
      }
    }
  },
  plugins: []
};

export default config;
