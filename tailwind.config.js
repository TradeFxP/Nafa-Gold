/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Mehrum Theme (Tiffany Blue)
        mehrum: {
          primary: '#0ABAB5',
          secondary: '#81D8D0',
          dark: '#058A86',
          light: '#B5F1EE',
          bg: '#F0FFFE',
          text: '#1A1A1A'
        },
        // Gold Theme
        gold: {
          primary: '#6B1B3D',
          secondary: '#8B2952',
          dark: '#4A1229',
          light: '#D4A5BA',
          bg: '#F0FFFE',
          text: '#1A1A1A',
          accent: '#B8942C'
        }
      },
      fontFamily: {
        'sans': ['Montserrat', 'sans-serif'],
        'serif': ['Playfair Display', 'serif'],
        'elegant': ['Cormorant Garamond', 'serif']
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'scale-in': 'scaleIn 0.4s ease-out',
        'shimmer': 'shimmer 2s infinite'
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' }
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' }
        }
      }
    },
  },
  plugins: [],
}
