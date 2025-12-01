/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'luxury-blue': {
          DEFAULT: '#1e3a8a',
          light: '#3b82f6',
          dark: '#1e40af',
        },
      },
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
        'inter': ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-1': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'gradient-2': 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)',
        'gradient-3': 'linear-gradient(135deg, #667eea 0%, #1e3a8a 100%)',
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'soft': '0 8px 32px rgba(0, 0, 0, 0.1)',
        'medium': '0 12px 48px rgba(0, 0, 0, 0.15)',
        'strong': '0 20px 60px rgba(0, 0, 0, 0.2)',
      },
    },
  },
  plugins: [],
}

