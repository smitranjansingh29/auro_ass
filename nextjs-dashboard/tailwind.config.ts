import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        sidebar: {
          DEFAULT: "#0F2B6D"
        }
      },
      boxShadow: {
        soft: "0 6px 24px -8px rgba(16,24,40,.12)"
      },
      borderRadius: {
        "2xl":"1rem"
      }
    }
  },
  plugins: []
} satisfies Config;
