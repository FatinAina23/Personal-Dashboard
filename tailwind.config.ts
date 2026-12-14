import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#513B59",
        muted: "#826E83",
        lavender: "#C9B1D0",
        mauve: "#9C7BA9",
        lilac: "#E8D9E8",
        blush: "#E7B8C8",
        mint: "#B8D8C8",
        sky: "#B9CEE8",
        butter: "#F3D994",
        cream: "#F4E9DD",
        ivory: "#FAF0E8",
        plum: "#84668E",
        peach: "#F1C6AE",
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
