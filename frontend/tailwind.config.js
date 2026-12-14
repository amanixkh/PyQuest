/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        mono: ["JetBrains Mono", "Fira Code", "monospace"],
      },
      colors: {
        brand: {
          green: "#16A36A",
          greenDark: "#128556",
          greenLight: "#E5F5EC",
          navy: "#172B4D",
          yellow: "#FFC857",
          bg: "#F7F9FC",
          text: "#263449",
        },
      },
      boxShadow: {
        soft: "0 4px 20px -2px rgba(23, 43, 77, 0.06)",
        card: "0 2px 12px rgba(23, 43, 77, 0.05)",
        button: "0 4px 0 #128556",
        buttonYellow: "0 4px 0 #E0A830",
      },
      keyframes: {
        fadeSlideUp: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pop: {
          "0%": { transform: "scale(0.95)" },
          "50%": { transform: "scale(1.04)" },
          "100%": { transform: "scale(1)" },
        },
        shake: {
          "0%, 100%": { transform: "translateX(0)" },
          "20%, 60%": { transform: "translateX(-5px)" },
          "40%, 80%": { transform: "translateX(5px)" },
        },
        confettiFall: {
          "0%": { transform: "translateY(-20px) rotate(0deg)", opacity: "1" },
          "100%": { transform: "translateY(100vh) rotate(720deg)", opacity: "0" },
        },
      },
      animation: {
        fadeSlideUp: "fadeSlideUp 0.35s ease-out",
        pop: "pop 0.3s ease-out",
        shake: "shake 0.35s ease-in-out",
        confetti: "confettiFall 2.8s linear forwards",
      },
    },
  },
  plugins: [],
};
