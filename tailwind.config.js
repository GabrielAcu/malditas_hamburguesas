/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          pink: '#ff007f',
          'pink-dark': '#d9006c',
          cheddar: '#fbbf24',
          dark: '#09090b',
          surface: '#141418',
        },
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'Impact', 'sans-serif'],
        marker: ['"Permanent Marker"', 'cursive'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        neon: '0 0 25px rgba(255, 0, 127, 0.35)',
        'neon-lg': '0 0 40px rgba(255, 0, 127, 0.45)',
        up: '0 -4px 24px rgba(0, 0, 0, 0.6)',
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.75rem',
      },
    },
  },
  plugins: [],
};
