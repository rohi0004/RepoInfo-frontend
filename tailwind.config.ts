import type { Config } from "tailwindcss";

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#0D1117",
          surface: "#161B22",
          card: "#21262D",
          overlay: "#1C2128",
        },
        border: {
          DEFAULT: "#30363D",
          muted: "#21262D",
          subtle: "#21262D80",
        },
        text: {
          primary: "#F0F6FC",
          secondary: "#8B949E",
          tertiary: "#6E7681",
          disabled: "#484F58",
        },
        accent: {
          DEFAULT: "#2F81F7",
          hover: "#409BFF",
          muted: "#2F81F71A",
          emphasis: "#1F6FEB",
        },
        success: {
          DEFAULT: "#238636",
          hover: "#2EA043",
          muted: "#23863626",
        },
        danger: {
          DEFAULT: "#DA3633",
          hover: "#F85149",
          muted: "#DA363326",
        },
        warning: {
          DEFAULT: "#D29922",
          hover: "#E3B341",
          muted: "#D2992226",
        },
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Helvetica",
          "Arial",
          "sans-serif",
        ],
        mono: [
          "ui-monospace",
          "SFMono-Regular",
          "SF Mono",
          "Menlo",
          "Consolas",
          "Liberation Mono",
          "monospace",
        ],
      },
      fontSize: {
        xxs: ["0.6875rem", { lineHeight: "1rem" }],
      },
      borderRadius: {
        md: "6px",
        lg: "8px",
        xl: "12px",
      },
      boxShadow: {
        elevated: "0 8px 24px rgba(1, 4, 9, 0.6)",
        popover: "0 0 0 1px #30363D, 0 8px 24px rgba(1, 4, 9, 0.6)",
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "slide-up": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-1000px 0" },
          "100%": { backgroundPosition: "1000px 0" },
        },
        "pulse-dot": {
          "0%, 100%": { opacity: "0.3" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.15s ease-out",
        "slide-up": "slide-up 0.2s ease-out",
        shimmer: "shimmer 2s infinite linear",
        "pulse-dot": "pulse-dot 1.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
