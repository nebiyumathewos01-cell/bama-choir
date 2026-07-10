/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        gold: {
          50:  '#fefce8',
          100: '#fef9c3',
          200: '#fef08a',
          300: '#fde047',
          400: '#facc15',
          500: '#D4AF37',
          600: '#b8941e',
          700: '#9a7a10',
          800: '#7c6110',
          900: '#5f4b10',
        },
        dark: {
          50:  '#f8f8fc',
          100: '#f0f0f8',
          200: '#e0e0f0',
          300: '#c0c0d8',
          400: '#8080a8',
          500: '#404060',
          600: '#252535',
          700: '#1a1a28',
          800: '#12121e',
          900: '#0a0a14',
          950: '#050508',
        },
      },
      fontFamily: {
        sans:    ['Inter', 'system-ui', 'sans-serif'],
        amharic: ['"Noto Sans Ethiopic"', 'sans-serif'],
        mono:    ['"JetBrains Mono"', 'monospace'],
      },
      animation: {
        'fade-in':      'fadeIn 0.5s ease forwards',
        'fade-up':      'fadeUp 0.6s ease forwards',
        'slide-down':   'slideDown 0.3s ease forwards',
        'pulse-gold':   'pulseGold 3s ease-in-out infinite',
        'float':        'float 5s ease-in-out infinite',
        'shimmer':      'shimmer 2.5s linear infinite',
        'spin-slow':    'spin 20s linear infinite',
      },
      keyframes: {
        fadeIn:     { from: { opacity: '0' }, to: { opacity: '1' } },
        fadeUp:     { from: { opacity: '0', transform: 'translateY(24px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        slideDown:  { from: { opacity: '0', transform: 'translateY(-12px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        pulseGold:  { '0%,100%': { boxShadow: '0 0 16px rgba(212,175,55,0.25)' }, '50%': { boxShadow: '0 0 40px rgba(212,175,55,0.6)' } },
        float:      { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        shimmer:    { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
      },
      backgroundImage: {
        'gold-gradient':  'linear-gradient(135deg, #D4AF37 0%, #f5d76e 50%, #D4AF37 100%)',
        'dark-gradient':  'linear-gradient(135deg, #0a0a14 0%, #12121e 100%)',
      },
    },
  },
  plugins: [],
}
