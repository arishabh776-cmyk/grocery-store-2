/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FAF7F0",
        forest: "#14241A",
        forestlight: "#1F3D2B",
        sage: "#E8EDE2",
        umber: "#8B6F47",
        rust: "#D97D3D",
        charcoal: "#2B2620",
        paper: "#F3EEE1",
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Work Sans", "sans-serif"],
      },
      keyframes: {
        riseIn: {
          "0%": { opacity: 0, transform: "translateY(14px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        popIn: {
          "0%": { opacity: 0, transform: "scale(0.96)" },
          "100%": { opacity: 1, transform: "scale(1)" },
        },
      },
      animation: {
        riseIn: "riseIn 0.6s cubic-bezier(.16,1,.3,1) both",
        popIn: "popIn 0.4s cubic-bezier(.16,1,.3,1) both",
      },
    },
  },
  plugins: [],
};
