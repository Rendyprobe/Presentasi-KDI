/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        ink: "#050816",
        panel: "rgba(9, 20, 38, 0.72)",
        cyan: "#2de2e6",
        violet: "#8b5cf6",
        plasma: "#ff4fd8",
        acid: "#7cff6b",
        amber: "#ffd166",
      },
      boxShadow: {
        neon: "0 0 30px rgba(45, 226, 230, 0.26)",
        violet: "0 0 34px rgba(139, 92, 246, 0.28)",
      },
      backgroundImage: {
        "radial-cyber":
          "radial-gradient(circle at 20% 10%, rgba(45,226,230,.18), transparent 28%), radial-gradient(circle at 80% 18%, rgba(255,79,216,.14), transparent 26%), radial-gradient(circle at 50% 95%, rgba(124,255,107,.08), transparent 30%)",
      },
      keyframes: {
        drift: {
          "0%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(18px, -14px, 0)" },
          "100%": { transform: "translate3d(0, 0, 0)" },
        },
        scan: {
          "0%": { transform: "translateY(-120%)", opacity: "0" },
          "12%": { opacity: ".8" },
          "100%": { transform: "translateY(120vh)", opacity: "0" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: ".5" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        drift: "drift 9s ease-in-out infinite",
        scan: "scan 6s linear infinite",
        pulseGlow: "pulseGlow 2.8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
