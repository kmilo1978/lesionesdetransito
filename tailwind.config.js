/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./dist/**/*.html', './src/app.js'],
  theme: {
    extend: {
      fontFamily: { sans: ['system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'] },
      colors: {
        navy: { 800: '#1e293b', 900: '#0f172a', 950: '#070d1a' },
        gold: { 500: '#b2966a', 600: '#9b8159', 700: '#6f5a38' },
      },
      boxShadow: { glow: '0 0 20px rgba(178, 150, 106, 0.2)' },
    },
  },
  plugins: [],
};
