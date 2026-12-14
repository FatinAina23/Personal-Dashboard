import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#493632",
        muted: "#85645E",
        "warm-white": "#FFFCF8",
        "butter-cream": "#FFF1D6",
        "deep-red": "#B40000",
        "dark-cocoa": "#493632",
        "muted-cocoa": "#85645E",
        wine: "#3A1014",
        "hot-pink": "#D44A72",
        "blush-card": "#FFE3E6",
        lavender: "#FFF5EB",
        mauve: "#E89AAF",
        lilac: "#EAD1C5",
        "soft-lilac": "#FFF5EB",
        blush: "#F4C6D2",
        rose: "#E89AAF",
        berry: "#B95F79",
        mint: "#B9D0B9",
        sky: "#B9D2E8",
        butter: "#F3D995",
        cream: "#FFFCF8",
        ivory: "#FFF1D6",
        plum: "#493632",
        peach: "#EAD1C5",
      },
      fontFamily: {
        sans: ["var(--font-body)"],
        display: ["var(--font-display)"],
        mono: ["DM Mono", "monospace"],
      },
      boxShadow: {
        soft: "0 12px 35px rgba(52, 45, 61, 0.07)",
      },
    },
  },
  plugins: [],
};

export default config;
