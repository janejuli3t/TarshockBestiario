/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#070605',
          900: '#0c0a07',
          800: '#13100b',
          700: '#1c1710',
          600: '#272016',
          500: '#342a1d',
        },
        parchment: {
          50: '#f4ecd8',
          100: '#e9dcc0',
          200: '#d8c39b',
          300: '#c0a878',
          400: '#9c855c',
        },
        gold: {
          light: '#d9b56a',
          DEFAULT: '#b08a45',
          dark: '#7d5f2c',
          deep: '#5a431d',
        },
        blood: {
          light: '#b5482f',
          DEFAULT: '#7c2420',
          dark: '#54130f',
        },
        umbra: {
          light: '#9a86b8',
          DEFAULT: '#6b577f',
          dark: '#3c3050',
        },
      },
      fontFamily: {
        display: ['"Cinzel Decorative"', '"Cinzel"', 'serif'],
        title: ['"Cinzel"', 'serif'],
        body: ['"IM Fell English"', 'Georgia', 'serif'],
        sc: ['"IM Fell English SC"', '"Cinzel"', 'serif'],
        script: ['"Tangerine"', '"IM Fell English"', 'cursive'],
      },
      letterSpacing: {
        seal: '0.32em',
      },
      keyframes: {
        flicker: {
          '0%, 100%': { opacity: '0.78', filter: 'brightness(0.96)' },
          '45%': { opacity: '1', filter: 'brightness(1.06)' },
          '70%': { opacity: '0.9' },
        },
        emberRise: {
          '0%': { transform: 'translateY(0)', opacity: '0' },
          '20%': { opacity: '0.5' },
          '100%': { transform: 'translateY(-40px)', opacity: '0' },
        },
      },
      animation: {
        flicker: 'flicker 5s ease-in-out infinite',
        ember: 'emberRise 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
