/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'navy-dark': '#0f172a',
        'navy-light': '#1e293b',
        'primary-red': '#ef4444',
      }
    },
  },
  plugins: [],
}