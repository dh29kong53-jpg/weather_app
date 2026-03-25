import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#ecfdf5",
          100: "#d1fae5",
          200: "#a7f3d0",
          300: "#6ee7b7",
          500: "#22c55e",
          600: "#16a34a",
          900: "#166534",
        },
      },
      boxShadow: {
        card: "0 10px 25px rgba(15, 23, 42, 0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
