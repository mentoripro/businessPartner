/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f4f6f8',
          100: '#e3e7ec',
          200: '#c5d0db',
          300: '#9eadc0',
          400: '#768ca3',
          500: '#566e87',
          600: '#3d5166',
          700: '#2c3b4b',
          800: '#1e2933',
          900: '#0f172a', // Deep Navy Main
        },
        gold: {
          100: '#f9f5eb',
          200: '#efe4cd',
          300: '#e4d2ae',
          400: '#d4b67d',
          500: '#c5a065', // Main Gold
          600: '#a8864d',
          700: '#8b6e3f',
          800: '#705833',
          900: '#564328',
        }
      },
      fontFamily: {
        serif: ['"Merriweather"', 'serif'],
        sans: ['"Inter"', 'sans-serif'],
      },
      container: {
        center: true,
        padding: '1rem',
        screens: {
          sm: '640px',
          md: '768px',
          lg: '1024px',
          xl: '1280px',
          '2xl': '1280px', // Limit max width for classic look
        },
      }
    },
  },
  plugins: [],
}
