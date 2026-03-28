/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'archivo-narrow': ['"Archivo Narrow"', 'sans-serif'],
        'archivo-black': ['"Archivo Black"', 'sans-serif'],
      },
      colors: {
        'dark-bg': '#121212',
        'jv-red': '#FF0000',
      }
    },
  },
  plugins: [
    require('@tailwindcss/container-queries'),
  ],
}