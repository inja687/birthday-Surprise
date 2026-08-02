/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Signature palette — "midnight confetti":
        // deep ink background, hot-pink + gold as the two accents that fight for attention.
        ink: {
          950: "#0b0714",
          900: "#130b24",
          800: "#1d1233",
        },
        candy: {
          400: "#ff6fb5",
          500: "#ff3d9a",
          600: "#e0197a",
        },
        gold: {
          300: "#ffe9a8",
          400: "#ffd76a",
          500: "#f4b93e",
        },
        grape: {
          400: "#b98cff",
          500: "#9a5bff",
        },
      },
      fontFamily: {
        display: ["'Baloo 2'", "cursive"],
        body: ["'Poppins'", "sans-serif"],
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-22px) rotate(6deg)" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        wiggle: {
          "0%, 100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
        glow: {
          "0%, 100%": { opacity: 0.6 },
          "50%": { opacity: 1 },
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" },
        },
      },
      animation: {
        float: "float 5s ease-in-out infinite",
        floatSlow: "floatSlow 7s ease-in-out infinite",
        wiggle: "wiggle 1.2s ease-in-out infinite",
        glow: "glow 2.4s ease-in-out infinite",
        shimmer: "shimmer 3s linear infinite",
      },
      boxShadow: {
        glass: "0 8px 32px 0 rgba(0,0,0,0.45)",
        candyGlow: "0 0 40px rgba(255,61,154,0.35)",
        goldGlow: "0 0 40px rgba(244,185,62,0.35)",
      },
    },
  },
  plugins: [],
};
