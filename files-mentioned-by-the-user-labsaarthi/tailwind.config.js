/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#071527",
        muted: "#4b5b6d",
        teal: {
          50: "#eefcfb",
          100: "#d4f7f4",
          500: "#07998f",
          600: "#007f78",
          700: "#006761",
          900: "#00313f"
        }
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Georgia", "Cambria", "Times New Roman", "serif"]
      },
      boxShadow: {
        soft: "0 18px 55px rgba(9, 50, 63, 0.10)",
        card: "0 10px 30px rgba(9, 50, 63, 0.08)"
      }
    }
  },
  plugins: []
};
