/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#05020A",
        paper: "#0F0518",
        subtle: "#1A0B2E",
        primary: {
          DEFAULT: "#D900FF",
          hover: "#FF00CC",
        },
        secondary: {
          DEFAULT: "#00F0FF",
          hover: "#00CCFF",
        },
        accent: {
          lime: "#CCFF00",
          violet: "#7000FF",
        },
        text: {
          primary: "#FFFFFF",
          secondary: "#B4A0D1",
          muted: "#685485",
        },
        border: {
          DEFAULT: "rgba(255, 255, 255, 0.1)",
          active: "rgba(255, 255, 255, 0.3)",
        },
      },
      fontFamily: {
        heading: ["Unbounded", "sans-serif"],
        body: ["Space Grotesk", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      borderRadius: {
        lg: "24px",
        md: "12px",
        sm: "4px",
      },
      boxShadow: {
        glow: "0 0 40px -10px rgba(217, 0, 255, 0.3)",
        neon: "0 0 0 1px rgba(255,255,255,0.1), 0 0 15px rgba(0,240,255,0.2)",
        "primary-glow": "0 0 30px rgba(217, 0, 255, 0.5)",
        "secondary-glow": "0 0 30px rgba(0, 240, 255, 0.2)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: 1 },
          "50%": { opacity: 0.5 },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "pulse-glow": "pulse-glow 3s infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};