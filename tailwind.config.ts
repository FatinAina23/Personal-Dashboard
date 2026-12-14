import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#29272A",
        muted: "#7F797F",
        lavender: "#E8E2FF",
        blush: "#FBE4E8",
        mint: "#DDF2E9",
        sky: "#DDEEFF",
        butter: "#FFF0B8",
        cream: "#FCFAF8",
      },
      fontFamily: {
        sans: ["var(--font-body)"],
        display: ["var(--font-display)"],
      },
      boxShadow: {
        soft: "0 12px 35px rgba(52, 45, 61, 0.07)",
      },
    },
  },
  plugins: [],
};

export default config;
