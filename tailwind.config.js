/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: "#111111",
        light: "#f5f5f5",
        gray: {
            800: "#1f1f1f",
            900: "#161616",
        }
      },
      fontFamily: {
        plaster: ["Plaster", "sans-serif"],
        inter: ["Inter", "sans-serif"],
        dm: ["DM Sans", "sans-serif"],
      }
    },
  },
  plugins: [],
}
