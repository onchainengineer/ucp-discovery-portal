import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // UCP Design System
        primary: {
          DEFAULT: "#1a73e8",
          hover: "#1557b0",
          light: "#e8f0fe",
        },
        surface: {
          DEFAULT: "#ffffff",
          secondary: "#f8f9fa",
          border: "#e0e0e0",
        },
        text: {
          primary: "#202124",
          secondary: "#5f6368",
          muted: "#80868b",
        },
        success: "#34a853",
        warning: "#fbbc04",
        error: "#ea4335",
      },
      fontFamily: {
        sans: [
          "Google Sans",
          "Roboto",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
      },
      borderRadius: {
        xl: "16px",
        "2xl": "24px",
        pill: "50px",
      },
      boxShadow: {
        card: "0 1px 2px rgba(0, 0, 0, 0.1), 0 2px 8px rgba(0, 0, 0, 0.08)",
        "card-hover":
          "0 4px 12px rgba(0, 0, 0, 0.15), 0 2px 4px rgba(0, 0, 0, 0.1)",
      },
    },
  },
  plugins: [],
};
export default config;
