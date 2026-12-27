/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        basket: {
          50: '#f3faf5',
          100: '#e2f4e7',
          500: '#2f9b63',
          600: '#247d4e',
          700: '#1e633f',
          900: '#163a2a',
        },
        cream: '#fffaf0',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Georgia', 'serif'],
      },
      boxShadow: {
        soft: '0 18px 50px rgba(22, 58, 42, 0.10)',
      },
    },
  },
  plugins: [],
}
