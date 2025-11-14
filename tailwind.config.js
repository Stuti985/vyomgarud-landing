/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: "class",

  theme: {
    extend: {
      colors: {
        accent: "#ff7b00",
        primaryBg: "#0c0f12",
        secondaryBg: "#11151a",
        cardBg: "#161b22",
        borderDark: "#1f242b",
        charcoal: "#1c1c1c",
        vyomOrange: "#ff7b00",
      },

      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
        inter: ["Inter", "sans-serif"],
        montserrat: ["Montserrat", "sans-serif"],
      },

      dropShadow: {
        hero: "0 4px 10px rgba(255, 255, 255, 0.08)",
      },

      boxShadow: {
        card: "0 4px 20px rgba(0, 0, 0, 0.35)",
        cardHover: "0 8px 25px rgba(255, 123, 0, 0.15)",
      },
    },
  },

  plugins: [],
};