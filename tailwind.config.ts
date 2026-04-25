import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./hooks/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#07070a",
        "bg-2": "#0d0a0c",
        ink: "#ece6dc",
        "ink-dim": "#8a8178",
        accent: "#dc2626",
        "accent-dim": "#7f1414",
        paper: "#f3ead4",
        "paper-ink": "#12100c",
        gold: "#b99a5b",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Times New Roman", "serif"],
        mono: ["var(--font-mono)", "Courier New", "monospace"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      animation: {
        "grain-shift": "grainShift 0.9s steps(4) infinite",
        "stamp-pulse": "stampPulse 2.5s ease-in-out infinite",
        bob: "bob 1.8s ease-in-out infinite",
        glitch: "glitch 2s infinite",
        "scan-line": "scanLine 8s linear infinite",
        marquee: "marquee 40s linear infinite",
        "pulse-red": "pulseRed 2s ease-in-out infinite",
      },
      keyframes: {
        grainShift: {
          "0%": { transform: "translate(0,0)" },
          "25%": { transform: "translate(-4%, 3%)" },
          "50%": { transform: "translate(2%, -3%)" },
          "75%": { transform: "translate(-3%, -2%)" },
          "100%": { transform: "translate(4%, 2%)" },
        },
        stampPulse: {
          "0%, 100%": { opacity: "0.85" },
          "50%": { opacity: "0.5" },
        },
        bob: {
          "0%, 100%": { transform: "rotate(-45deg) translate(0,0)" },
          "50%": { transform: "rotate(-45deg) translate(4px, 4px)" },
        },
        glitch: {
          "0%, 90%, 100%": { textShadow: "0 0 0 transparent" },
          "92%": { textShadow: "-2px 0 #dc2626, 2px 0 cyan" },
          "94%": { textShadow: "2px 0 #dc2626, -2px 0 cyan" },
        },
        scanLine: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100vh)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        pulseRed: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(220,38,38,0.6)" },
          "50%": { boxShadow: "0 0 0 12px rgba(220,38,38,0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
