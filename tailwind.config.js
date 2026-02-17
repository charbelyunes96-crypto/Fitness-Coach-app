/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        charcoal: {
          900: "#1a1a1a",
          800: "#222222",
          700: "#2d2d2d",
          600: "#3a3a3a",
          500: "#4a4a4a",
        },
        accent: {
          DEFAULT: "#22c55e",
          light: "#4ade80",
          dark: "#16a34a",
          muted: "rgba(34, 197, 94, 0.15)",
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};
