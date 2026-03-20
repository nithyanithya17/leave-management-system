/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          cream: '#F8F3E8',
          amber: '#E6A834',
          rust: '#C6562B',
          pine: '#173B3A',
          ink: '#1F1F1F'
        }
      },
      boxShadow: {
        glow: '0 20px 60px -20px rgba(23, 59, 58, 0.45)'
      }
    }
  },
  plugins: []
};
