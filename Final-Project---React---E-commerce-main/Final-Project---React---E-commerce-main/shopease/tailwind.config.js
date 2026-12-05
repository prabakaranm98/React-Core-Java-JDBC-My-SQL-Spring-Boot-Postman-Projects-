/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1F2A24",
        cream: "#F7F5F0",
        parchment: "#EFEBE1",
        sage: "#4C6B58",
        sageDark: "#33473C",
        brass: "#C08A3E",
        brassLight: "#D9A758",
        rust: "#A8492E",
      },
      fontFamily: {
        display: ["'Fraunces'", "serif"],
        body: ["'Inter'", "sans-serif"],
      },
    },
  },
  plugins: [],
}
