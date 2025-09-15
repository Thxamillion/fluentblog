import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Fluent Diary Color Palette
        primary: {
          DEFAULT: "#6366f1", // Indigo
          50: "#eef2ff",
          100: "#e0e7ff",
          500: "#6366f1",
          600: "#5855eb",
          700: "#4f46e5",
        },
        gray: {
          50: "#f9fafb",
          100: "#f3f4f6",
          200: "#e5e7eb",
          300: "#d1d5db",
          400: "#9ca3af",
          500: "#6b7280", // Text secondary
          600: "#4b5563",
          700: "#374151",
          800: "#1f2937", // Text primary
          900: "#111827",
        },
        success: {
          DEFAULT: "#10b981",
          50: "#ecfdf5",
          500: "#10b981",
        },
      },
      maxWidth: {
        "container": "1200px", // Fluent container max width
      },
      spacing: {
        // Fluent spacing system
        "18": "4.5rem", // 72px
        "20": "5rem",   // 80px
      },
      fontSize: {
        // Fluent typography scale
        "hero": ["48px", { lineHeight: "56px", fontWeight: "700" }],
        "section": ["36px", { lineHeight: "40px", fontWeight: "700" }],
        "subtitle": ["20px", { lineHeight: "28px", fontWeight: "400" }],
        "feature": ["18px", { lineHeight: "24px", fontWeight: "600" }],
      },
      borderRadius: {
        "card": "12px", // Card border radius
        "badge": "12px", // Badge border radius
        "btn": "8px", // Button border radius
      },
      padding: {
        "card": "24px", // Card padding
        "card-lg": "32px", // Large card padding
        "section": "80px 24px", // Section padding
      },
      gap: {
        "card": "32px", // Gap between cards
        "hero": "64px", // Hero section gap
      },
      boxShadow: {
        "card": "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
        "card-hover": "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
      },
    },
  },
  plugins: [],
} satisfies Config;