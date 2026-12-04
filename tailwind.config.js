/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: { display: ['Marcellus', 'Georgia', 'serif'] },
      colors: { brand: '#a37036' },
    },
  },
  plugins: [],
};
