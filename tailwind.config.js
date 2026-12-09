/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    // Site breakpoints (mobile-first):
    //   base  320–776px   mobile
    //   md    777–1199px  tablet
    //   lg    1200px+     desktop
    //   xl    1440px+     large desktop
    //   2xl   1920px+     full HD and up
    screens: {
      md: '777px',
      lg: '1200px',
      xl: '1440px',
      '2xl': '1920px',
    },
    extend: {
      fontFamily: { display: ['Marcellus', 'Georgia', 'serif'] },
      colors: { brand: '#a37036' },
    },
  },
  plugins: [],
};
