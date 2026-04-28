/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-dark': '#0f172a',    /* Dark Blue */
        'brand-blue': '#1d4ed8',    /* Blue */
        'brand-light': '#dbeafe',   /* Light Blue */
        'brand-cyan': '#06b6d4',    /* Cyan */
        'brand-gray': '#f1f5f9',    /* Light Gray */
      },
      fontFamily: {
        sans: ['Inter', 'Poppins', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
