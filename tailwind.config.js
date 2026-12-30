import animate from 'tailwindcss-animate'

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Bebas Neue', 'Impact', 'sans-serif'],
      },
      colors: {
        ink: {
          800: '#12332a',
          900: '#0a211b',
          950: '#04130f',
        },
      },
      keyframes: {
        'fade-in-up': {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        blob: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
        },
        marquee: {
          to: { transform: 'translateX(-50%)' },
        },
        mesh: {
          '0%, 100%': { transform: 'translate(0, 0) rotate(0deg)' },
          '33%': { transform: 'translate(30px, -30px) rotate(120deg)' },
          '66%': { transform: 'translate(-30px, 30px) rotate(240deg)' },
        },
        'pulse-line': {
          '0%': { transform: 'translateX(-100%)', opacity: '0' },
          '50%': { opacity: '1' },
          '100%': { transform: 'translateX(400%)', opacity: '0' },
        },
      },
      animation: {
        'fade-in-up': 'fade-in-up 1s ease-out',
        blob: 'blob 7s ease-in-out infinite',
        marquee: 'marquee 30s linear infinite',
        mesh: 'mesh 15s ease-in-out infinite',
        'pulse-line': 'pulse-line 3s ease-in-out infinite',
        'spin-slow': 'spin 8s linear infinite',
      },
    },
  },
  plugins: [animate],
}
