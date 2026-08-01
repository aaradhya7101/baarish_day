/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        colors: {
          paper: {
            50: '#FDFCF7',
            100: '#FBF8EF',
            200: '#F5EFE0',
            300: '#EAE1CB',
            400: '#D8CBB0',
            500: '#BFB091',
          },
          sepia: {
            500: '#705843',
            800: '#3D2F24',
            900: '#231A13',
          },
          rosewood: {
            400: '#E07A5F',
            500: '#D1495B',
            600: '#B03A48',
            700: '#8A2733',
          },
          tape: {
            yellow: 'rgba(243, 230, 180, 0.75)',
            white: 'rgba(255, 255, 255, 0.70)',
          }
        },
        fontFamily: {
          handwriting: ['"Caveat"', '"Kalam"', 'cursive'],
          serif: ['"Cormorant Garamond"', '"Playfair Display"', 'serif'],
          sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        },
        boxShadow: {
          'polaroid': '0 10px 25px -5px rgba(61, 47, 36, 0.15), 0 8px 10px -6px rgba(61, 47, 36, 0.1)',
          'polaroid-hover': '0 20px 35px -5px rgba(61, 47, 36, 0.25), 0 12px 15px -6px rgba(61, 47, 36, 0.15)',
          'paper-edge': 'inset 0 0 100px rgba(112, 88, 67, 0.08), 0 15px 35px rgba(35, 26, 19, 0.12)',
        },
        animation: {
          'float': 'float 6s ease-in-out infinite',
          'pulse-gentle': 'pulseGentle 3s ease-in-out infinite',
          'wiggle': 'wiggle 0.5s ease-in-out infinite',
        },
        keyframes: {
          float: {
            '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
            '50%': { transform: 'translateY(-12px) rotate(2deg)' },
          },
          pulseGentle: {
            '0%, 100%': { opacity: '1', transform: 'scale(1)' },
            '50%': { opacity: '0.85', transform: 'scale(1.03)' },
          },
          wiggle: {
            '0%, 100%': { transform: 'rotate(-2deg)' },
            '50%': { transform: 'rotate(2deg)' },
          }
        }
      },
    },
    plugins: [],
  }