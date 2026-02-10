import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        // Custom Palette
        "aurora-dark": "#0f0c29",
        "aurora-mid": "#302b63",
        "aurora-light": "#24243e",
        "glass-white": "rgba(255, 255, 255, 0.1)",
        "glass-border": "rgba(255, 255, 255, 0.2)",
      },
      fontFamily: {
        outfit: ["var(--font-outfit)", "sans-serif"],
      },
      backgroundImage: {
        "aurora-gradient":
          "linear-gradient(to right, #0f0c29, #302b63, #24243e)",
        "card-gradient":
          "linear-gradient(145deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)",
      },
    },
  },
  plugins: [],
} satisfies Config;
