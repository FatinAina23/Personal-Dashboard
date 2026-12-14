import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#49343A",
        muted: "#76535C",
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
        cream: "#FFF5EB",
        ivory: "#FFF5EB",
        plum: "#49343A",
        peach: "#EAD1C5",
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
