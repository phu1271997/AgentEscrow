import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      boxShadow: {
        glow: "0 0 0 1px rgba(99,242,213,0.18), 0 20px 60px rgba(0,0,0,0.25)",
      },
    },
  },
  plugins: [],
};

export default config;
