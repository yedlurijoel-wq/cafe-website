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
        cafe: {
          50: '#fdfbf7',
          100: '#f7f2e8',
          200: '#eee0cb',
          300: '#e2c8a3',
          400: '#d3a975',
          500: '#c58b4b',
          600: '#b7733f',
          700: '#985835',
          800: '#7a4630',
          900: '#633b2a',
          950: '#351d15',
        },
        espresso: {
          50: '#f6f5f3',
          100: '#e7e4df',
          200: '#cfc9c0',
          300: '#b0a69a',
          400: '#918476',
          500: '#796c5f',
          600: '#62564c',
          700: '#50463f',
          800: '#433c37',
          900: '#3a3430',
          950: '#1c1917',
        },
        amberGold: {
          DEFAULT: '#d97706',
          light: '#f59e0b',
          dark: '#b45309'
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        serif: ['Playfair Display', 'Merriweather', 'serif'],
      },
      boxShadow: {
        'warm-glow': '0 10px 30px -10px rgba(197, 139, 75, 0.3)',
        'dark-glow': '0 10px 30px -10px rgba(0, 0, 0, 0.5)',
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.15)',
      }
    },
  },
  plugins: [],
}
