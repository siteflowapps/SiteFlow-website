import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        coral: "#FF6B57",
        orangeSoft: "#FFB86C",
        violetModern: "#7C5CFC",
        parchment: "#FFF9F4",
        ink: "#111827",
        muted: "#6B7280",
      },
      boxShadow: {
        premium: "0 24px 80px rgba(17, 24, 39, 0.10)",
        glow: "0 22px 60px rgba(255, 107, 87, 0.22)",
      },
      borderRadius: {
        "2xl": "1.5rem",
        "3xl": "2rem",
      },
    },
  },
  plugins: [],
};

export default config;
