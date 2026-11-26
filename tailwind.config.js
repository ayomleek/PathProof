/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: '#FF515B', 400: '#FF7A82', 600: '#E63F49' },
        navy: { DEFAULT: '#101E2E', 950: '#0A1420', 800: '#16283C', 700: '#1E344D', 600: '#2A4562' },
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        sans: ['Figtree', 'system-ui', 'sans-serif'],
      },
      boxShadow: { glow: '0 0 70px -12px rgba(255,81,91,.5)' },
      keyframes: {
        drift: { '0%,100%': { transform: 'translateY(0) rotate(-2deg)' }, '50%': { transform: 'translateY(-10px) rotate(-2deg)' } },
        rise: { from: { opacity: 0, transform: 'translateY(14px)' }, to: { opacity: 1, transform: 'none' } },
      },
      animation: { drift: 'drift 7s ease-in-out infinite', rise: 'rise .6s ease-out both' },
    },
  },
  plugins: [],
};
