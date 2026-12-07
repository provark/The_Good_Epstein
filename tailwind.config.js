/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'Cambria', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        paper: '#FAF9F6',
        ink: '#1C1B1A',
        slateMuted: '#5C5A55',
        hairline: '#E5E2DC',
        navy: '#1B2A4A',
        navyHover: '#131F38',
        burgundy: '#6E2634',
      },
    },
  },
  plugins: [],
};
