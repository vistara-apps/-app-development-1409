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
          DEFAULT: 'hsl(240, 80%, 50%)',
          50: 'hsl(240, 80%, 95%)',
          100: 'hsl(240, 80%, 90%)',
          500: 'hsl(240, 80%, 50%)',
          600: 'hsl(240, 80%, 45%)',
          700: 'hsl(240, 80%, 40%)',
        },
        accent: {
          DEFAULT: 'hsl(170, 70%, 45%)',
          50: 'hsl(170, 70%, 95%)',
          100: 'hsl(170, 70%, 90%)',
          500: 'hsl(170, 70%, 45%)',
        },
        bg: 'hsl(220, 15%, 95%)',
        surface: 'hsl(0, 0%, 100%)',
        text: {
          primary: 'hsl(220, 15%, 15%)',
          secondary: 'hsl(220, 15%, 35%)',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'xl': '24px',
      },
      spacing: {
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(220, 15%, 10%, 0.1)',
        'focus': '0 0 0 3px hsla(170, 70%, 45%, 0.5)',
      },
      animation: {
        'fade-in': 'fadeIn 250ms cubic-bezier(0.22,1,0.36,1)',
        'slide-up': 'slideUp 250ms cubic-bezier(0.22,1,0.36,1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}