/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#150f23",
        blush: "#ff8f70",
        apricot: "#ffc857",
        mint: "#6fe7b1",
        lagoon: "#49d0ff",
        plum: "#7a5cff",
        snow: "#fef9ff",
        ink: "#261b3f",
      },
      fontFamily: {
        display: ["Poppins", "sans-serif"],
        body: ["Plus Jakarta Sans", "sans-serif"],
      },
      boxShadow: {
        glow: "0 18px 60px rgba(122, 92, 255, 0.24)",
        soft: "0 14px 40px rgba(28, 16, 52, 0.18)",
      },
      borderRadius: {
        "4xl": "2rem",
      },
      backgroundImage: {
        "hero-radial":
          "radial-gradient(circle at top left, rgba(255, 143, 112, 0.32), transparent 38%), radial-gradient(circle at top right, rgba(111, 231, 177, 0.2), transparent 42%), linear-gradient(135deg, rgba(122, 92, 255, 0.22), rgba(21, 15, 35, 0.95))",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 0 rgba(73, 208, 255, 0)" },
          "50%": { boxShadow: "0 0 32px rgba(73, 208, 255, 0.35)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "pulse-glow": "pulseGlow 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
