import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#071A49",
          light: "#0D3A66",
          deep: "#04102E",
          abyss: "#020A1F",
        },
        gold: {
          DEFAULT: "#B58A44",
          light: "#D0A85A",
        },
        charcoal: "#1E2430",
        mist: "#A9B4CE",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Avenir Next", "Montserrat", "Helvetica Neue", "Arial", "sans-serif"],
      },
      letterSpacing: {
        caps: "0.22em",
      },
      maxWidth: {
        container: "1200px",
      },
      backgroundImage: {
        "grid-faint":
          "linear-gradient(to right, rgba(169,180,206,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(169,180,206,0.06) 1px, transparent 1px)",
        "gold-grad": "linear-gradient(135deg, #D0A85A 0%, #B58A44 100%)",
        "navy-grad": "linear-gradient(180deg, #0D3A66 0%, #071A49 100%)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pulse-dot": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.35" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.9s cubic-bezier(0.16, 1, 0.3, 1) both",
        "pulse-dot": "pulse-dot 2.4s ease-in-out infinite",
        float: "float 7s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
