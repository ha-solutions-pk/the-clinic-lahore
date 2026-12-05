import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Porcelain glow — deep bordeaux primary, rose accent, porcelain
        // ivory ground. A skin clinic: warm, calm, clinical without
        // feeling like a hospital. Deliberately NOT the previous
        // clinics' teal, plum, navy, forest green, pine, terracotta,
        // petrol or indigo. (The token keeps the name `navy` so the
        // shared components need no changes; the values are bordeaux.)
        navy: {
          50: "#faf3f5",
          100: "#f5e3e8",
          200: "#eec9d3",
          300: "#dfa2b4",
          400: "#c97a93",
          500: "#b25a78",
          600: "#9c4260",
          700: "#7e3249",
          800: "#65273c",
          900: "#571f33",
          950: "#3a1220",
        },
        // Rose — the accent (buttons, highlights). Reads clearly with
        // white text.
        accent: {
          DEFAULT: "#c2506e",
          dark: "#9e3a55",
          light: "#fbe7ec",
        },
        ice: "#fbf6f3",
        mist: "#f6e9e6",
        gold: "#d9a441",
        ink: "#2b1a20",
        muted: "#6f5a63",
      },
      fontFamily: {
        display: ['"Fraunces"', '"Inter"', "serif"],
        sans: ['"Inter"', "-apple-system", "BlinkMacSystemFont", '"Segoe UI"', "Roboto", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
