import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#121117",
        muted: "#4D4C5C",
        "warm-white": "#FFFFFF",
        "butter-cream": "#FF7AAC",
        "deep-red": "#121117",
        "dark-cocoa": "#121117",
        "muted-cocoa": "#4D4C5C",
        lavender: "#F4F4F8",
        mauve: "#FF7AAC",
        lilac: "#99C5FF",
        "soft-lilac": "#F4F4F8",
        blush: "#FF7AAC",
        rose: "#FFDF3D",
        berry: "#FF7AAC",
        mint: "#99C5FF",
        sky: "#99C5FF",
        butter: "#FFDF3D",
        cream: "#F4F4F8",
        ivory: "#FFFFFF",
        plum: "#121117",
        peach: "#FFDF3D",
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
