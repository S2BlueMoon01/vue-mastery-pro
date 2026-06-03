/** @type {import('tailwindcss').Config} */
export default {
  // Dark mode điều khiển bằng class '.dark' trên <html> (do useTheme quản lý)
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Palette thương hiệu — xanh Vue
        brand: {
          50: '#ecfdf5', 100: '#d1fae5', 200: '#a7f3d0',
          300: '#6ee7b7', 400: '#42d392', 500: '#42b883',
          600: '#369d6f', 700: '#2f8a62', 800: '#276749', 900: '#14532d'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Fira Code"', 'Consolas', 'monospace']
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: 0, transform: 'translateY(8px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' }
        },
        'slide-in': {
          '0%': { transform: 'translateX(-12px)', opacity: 0 },
          '100%': { transform: 'translateX(0)', opacity: 1 }
        }
      },
      animation: {
        'fade-in': 'fade-in .4s ease both',
        'slide-in': 'slide-in .3s ease both'
      }
    }
  },
  plugins: []
}
