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
        'glow': '0 0 8px currentColor',
      },
      dropShadow: {
        'glow': '0 0 8px currentColor',
      },
      animation: {
        'tile-fall': 'tileFall 2s linear forwards',
        'tile-hit': 'tileHit 0.3s ease-out forwards',
        'tile-miss': 'tileMiss 0.3s ease-out forwards',
        'score-pop': 'scorePop 0.5s ease-out forwards',
        'pulse': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        tileFall: {
          '0%': { transform: 'translateY(-100px) scale(0.8)', opacity: '0' },
          '10%': { transform: 'translateY(-80px) scale(1)', opacity: '1' },
          '100%': { transform: 'translateY(calc(100vh + 100px))', opacity: '1' },
        },
        tileHit: {
          '0%': { transform: 'scale(1)', boxShadow: '0 0 0 0 rgba(74, 222, 128, 0)' },
          '50%': { transform: 'scale(1.3)', boxShadow: '0 0 0 10px rgba(74, 222, 128, 0.4)' },
          '100%': { transform: 'scale(0)', opacity: '0', boxShadow: '0 0 0 15px rgba(74, 222, 128, 0)' },
        },
        tileMiss: {
          '0%': { transform: 'scale(1)', backgroundColor: 'hsl(200, 80%, 50%)' },
          '50%': { transform: 'scale(1.1) rotate(5deg)', backgroundColor: 'hsl(0, 80%, 50%)' },
          '100%': { transform: 'scale(0) rotate(-5deg)', opacity: '0' },
        },
        scorePop: {
          '0%': { transform: 'scale(0.8) translateY(0)', opacity: '0' },
          '20%': { transform: 'scale(1.3) translateY(-10px)', opacity: '1' },
          '80%': { transform: 'scale(1) translateY(-20px)', opacity: '1' },
          '100%': { transform: 'scale(0.8) translateY(-30px)', opacity: '0' },
        },
        pulse: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
      },
    },
  },
  plugins: [],
}
