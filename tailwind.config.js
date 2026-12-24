/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        stage: {
          900: '#4a0d18',
          800: '#821f2d',
          700: '#6b0d21',
          cream: '#f1decb',
          accent: '#f0d6c6',
          ink: '#0d0f0e',
        },
      },
      fontFamily: {
        sans: ['"Inter Tight"', 'system-ui', 'sans-serif'],
        display: ['"Anton"', 'Impact', 'sans-serif'],
        script: ['"Caveat Brush"', 'cursive'],
      },
    },
  },
  plugins: [],
};
