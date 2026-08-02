/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#C8102E',
          'red-dark': '#9A0B22',
          'red-light': '#FFF0F2',
          gold: '#D4AF37',
          'gold-light': '#FDFBF7',
          dark: '#111827',
          slate: '#1E293B',
          gray: '#4B5563',
          light: '#F8FAFC',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Poppins', 'sans-serif'],
        heading: ['Playfair Display', 'Merriweather', 'serif'],
      },
      boxShadow: {
        'premium': '0 10px 30px -10px rgba(200, 16, 46, 0.12), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        'card-hover': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
      }
    },
  },
  plugins: [],
}
