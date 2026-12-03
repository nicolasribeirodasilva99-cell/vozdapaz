/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        night: {
          DEFAULT: '#0A1128',
          light: '#101B3C',
          deep: '#060B1D',
        },
        gold: {
          DEFAULT: '#D4B483',
          dark: '#B89A63',
          light: '#E8D5B0',
        },
        cream: '#F5EFE6',
        sage: '#8FAE8B',
      },
      fontFamily: {
        display: ['Cormorant Garamond', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        stars:
          'radial-gradient(ellipse at 20% -10%, rgba(212,180,131,0.08), transparent 50%), radial-gradient(ellipse at 80% 110%, rgba(143,174,139,0.06), transparent 50%), radial-gradient(ellipse at 50% 40%, #101B3C 0%, #0A1128 60%, #060B1D 100%)',
      },
    },
  },
  plugins: [],
};
