/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#6F7CF7',
          soft: '#EAE6FF',
        },
        accent: '#E6F0FF',
        bg: {
          DEFAULT: '#FFFFFF',
          dark: '#151718',
        },
        card: {
          DEFAULT: '#FFFFFF',
          dark: '#1F2937',
        },
        text: {
          DEFAULT: '#0F172A',
          secondary: 'rgba(15, 23, 42, 0.7)',
        },
        border: 'rgba(0, 0, 0, 0.06)',
        success: '#16A34A',
        warning: '#F59E0B',
        danger: '#EF4444',
      },
      borderRadius: {
        md: 14,
        lg: 20,
        xl: 24,
      },
      spacing: {
        xs: 6,
        sm: 10,
        md: 14,
        lg: 20,
        xl: 28,
      },
    },
  },
  plugins: [],
};
