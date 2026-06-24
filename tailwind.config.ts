import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sky: "#F0F4FF",     // background, light blue-white
        ink: "#1C1A17",     // primary text
        copper: "#C4784A",  // accent
        cream: "#E8E0D0",   // secondary off-white
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.04em",
      },
      keyframes: {
        spin: { to: { transform: "rotate(360deg)" } },
      },
    },
  },
  plugins: [],
};

export default config;
