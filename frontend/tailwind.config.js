/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "background-color": "#f4f4f4",
        "text-primary": "#466183",
        "div-primary": "#4471b3",
        "primary-darker": "#394c66",
        "secondary": "#9b9c9c"
      }
    },
  },
  plugins: [],
}

