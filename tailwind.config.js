/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#081120",
        sky: "#7dd3fc",
        brand: {
          50: "#eff8ff",
          100: "#d9f0ff",
          200: "#bce5ff",
          300: "#8dd7ff",
          400: "#53bfff",
          500: "#249eff",
          600: "#117fe6",
          700: "#0f64b6",
          800: "#124f8d",
          900: "#153f6f"
        },
        accent: {
          mint: "#73f0c4",
          amber: "#ffcf66",
          rose: "#ff7d7d"
        }
      },
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glow: "0 20px 80px rgba(36, 158, 255, 0.22)",
        soft: "0 20px 60px rgba(8, 17, 32, 0.12)"
      },
      backgroundImage: {
        "hero-mesh":
          "radial-gradient(circle at top left, rgba(36, 158, 255, 0.35), transparent 35%), radial-gradient(circle at top right, rgba(115, 240, 196, 0.18), transparent 30%), linear-gradient(180deg, #071120 0%, #0d1b34 52%, #f5f9ff 52%, #f8fbff 100%)"
      }
    },
  },
  plugins: [],
};
