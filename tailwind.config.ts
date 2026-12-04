import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: { DEFAULT: "#FAF8F5", deep: "#F1EDE6" },
        sage: { DEFAULT: "#4A6B5D", light: "#E3EBE6", dark: "#3A564A" },
        charcoal: { DEFAULT: "#2C302E", soft: "#5B625E" },
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: { fadeUp: "fadeUp .4s ease-out both" },
    },
  },
  plugins: [],
};
export default config;
