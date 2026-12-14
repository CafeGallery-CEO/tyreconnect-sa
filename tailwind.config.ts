import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: { DEFAULT: "1.25rem", lg: "2rem" }, screens: { "2xl": "1200px" } },
    extend: {
      colors: {
        navy: { 900: "#101B33", 800: "#16254A", 700: "#1D3160" },
        brand: { 600: "#2563EB", 700: "#1D4ED8", 50: "#EFF4FF" },
        accent: { 500: "#F97316", 600: "#EA680C", text: "#C2410C" },
        surface: "#F5F7FB",
        line: "#E2E8F0",
        ink: "#172033",
        muted: { DEFAULT: "#64748B", strong: "#566277" },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-jakarta)", "var(--font-inter)", "system-ui", "sans-serif"],
      },
      borderRadius: { md: "6px", lg: "8px" },
      boxShadow: { raised: "0 1px 2px rgb(16 27 51 / .06), 0 12px 32px -8px rgb(16 27 51 / .18)" },
    },
  },
  plugins: [],
};
export default config;
