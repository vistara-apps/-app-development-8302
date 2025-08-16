/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        primary: 'hsl(200, 80%, 50%)',
        accent: 'hsl(30, 100%, 60%)',
        bg: 'hsl(220, 10%, 15%)',
        surface: 'hsl(220, 10%, 20%)',
        'text-primary': 'hsl(220, 10%, 95%)',
        'text-secondary': 'hsl(220, 10%, 75%)',
        success: 'hsl(120, 60%, 50%)',
        warning: 'hsl(30, 80%, 55%)',
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '16px',
        'xl': '24px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
        'xxl': '32px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(0,0%,0%,0.1)',
        'focus': '0 0 0 3px var(--colors-primary)',
      },
      animation: {
        'tile-fall': 'tileFall 2s linear forwards',
        'tile-hit': 'tileHit 0.2s ease-out forwards',
        'score-pop': 'scorePop 0.3s ease-out forwards',
      },
      keyframes: {
        tileFall: {
          '0%': { transform: 'translateY(-100px)', opacity: '0' },
          '10%': { opacity: '1' },
          '100%': { transform: 'translateY(calc(100vh + 100px))' },
        },
        tileHit: {
          '0%': { transform: 'scale(1)', backgroundColor: 'hsl(200, 80%, 50%)' },
          '50%': { transform: 'scale(1.2)', backgroundColor: 'hsl(120, 60%, 50%)' },
          '100%': { transform: 'scale(0)', opacity: '0' },
        },
        scorePop: {
          '0%': { transform: 'scale(0.8) translateY(0)', opacity: '0' },
          '50%': { transform: 'scale(1.2) translateY(-10px)', opacity: '1' },
          '100%': { transform: 'scale(1) translateY(-20px)', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
}