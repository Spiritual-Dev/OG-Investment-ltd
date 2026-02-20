import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: {
            DEFAULT: "#0A2472",
            light: "#1E3A8A",
            dark: "#061A54",
            50: "#EFF4FF",
            100: "#D6E4FF",
            200: "#ADC8FF",
            300: "#84ABFF",
            400: "#5B8EFF",
            500: "#2E6EFF",
            600: "#0A2472",
            700: "#061A54",
            800: "#041240",
            900: "#020B2C",
          },
          red: {
            DEFAULT: "#C8102E",
            light: "#E8192D",
            dark: "#A00D24",
            50: "#FFF0F2",
            100: "#FFD6DB",
            200: "#FFADB7",
            300: "#FF8494",
            400: "#FF5B71",
            500: "#E8192D",
            600: "#C8102E",
            700: "#A00D24",
            800: "#780A1A",
            900: "#500610",
          },
          white: "#FFFFFF",
          offwhite: "#F8F9FC",
          gray: {
            50: "#F8F9FC",
            100: "#F0F2F8",
            200: "#E2E6F0",
            300: "#C5CCE0",
            400: "#96A0BF",
            500: "#6B789F",
            600: "#4A5578",
            700: "#2D3A5A",
            800: "#1A2340",
            900: "#0D1525",
          },
        },
      },
      fontFamily: {
        display: ["'Playfair Display'", "Georgia", "serif"],
        heading: ["'Poppins'", "system-ui", "sans-serif"],
        body: ["'Inter'", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "hero-gradient":
          "linear-gradient(135deg, #061A54 0%, #0A2472 50%, #1a1a2e 100%)",
        "red-gradient":
          "linear-gradient(135deg, #A00D24 0%, #C8102E 50%, #E8192D 100%)",
        "card-gradient":
          "linear-gradient(180deg, transparent 0%, rgba(6,26,84,0.95) 100%)",
        "section-gradient":
          "linear-gradient(180deg, #F8F9FC 0%, #FFFFFF 100%)",
      },
      boxShadow: {
        "brand-blue": "0 4px 30px rgba(10, 36, 114, 0.3)",
        "brand-red": "0 4px 30px rgba(200, 16, 46, 0.3)",
        "card-hover": "0 20px 60px rgba(10, 36, 114, 0.15)",
        luxury: "0 2px 40px rgba(10, 36, 114, 0.12)",
      },
      animation: {
        "fade-up": "fadeUp 0.7s ease forwards",
        "fade-in": "fadeIn 0.5s ease forwards",
        float: "float 6s ease-in-out infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        shimmer: "shimmer 2s linear infinite",
        marquee: "marquee 30s linear infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      screens: {
        xs: "480px",
      },
    },
  },
  plugins: [],
};

export default config;
