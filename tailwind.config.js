/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1A73E8',
          50: '#E3F2FD',
          100: '#BBDEFB',
          500: '#1A73E8',
          600: '#1557B0',
          700: '#0F3A78'
        },
        background: {
          dark: '#0B0E11',
          'dark-alt': '#0B1426',
          card: '#1E2329',
          dropdown: '#2B3139'
        },
        success: {
          DEFAULT: '#13CA88',
          500: '#13CA88'
        },
        warning: {
          DEFAULT: '#FCD535',
          500: '#FCD535'
        },
        gray: {
          50: '#FAFAFA',
          300: '#D9D9D9',
          750: '#707A8A'
        },
        text: {
          white: '#FFF',
          gray: '#707A8A',
          dark: '#1E2329'
        }
      },
      fontFamily: {
        'sf-pro': ['SF Pro Text', '-apple-system', 'Roboto', 'Helvetica', 'sans-serif']
      },
      fontSize: {
        '2xs': ['10px', { lineHeight: '130%' }],
        'xs': ['12px', { lineHeight: '130%' }],
        'sm': ['14px', { lineHeight: '130%' }],
        'base': ['16px', { lineHeight: '130%' }],
        'lg': ['20px', { lineHeight: '130%' }],
        'xl': ['24px', { lineHeight: '130%' }],
        '2xl': ['32px', { lineHeight: '130%' }],
        '3xl': ['40px', { lineHeight: '130%' }]
      },
      letterSpacing: {
        'tight': '0.2px'
      },
      borderRadius: {
        'xl': '12px'
      }
    },
  },
  plugins: [],
}
