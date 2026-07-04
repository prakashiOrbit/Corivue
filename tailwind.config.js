/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#E86B8A',
        secondary: '#F4A261',
        accent: '#2A9D8F',
        background: '#FFF5F7',
        surface: '#FFFFFF',
        text: '#1A1A2E',
        muted: '#6B7280',
        error: '#E63946',
        success: '#2A9D8F',
        warning: '#F4A261',
        chart: {
          temp: '#E86B8A',
          ph: '#2A9D8F',
          line: '#A78BFA',
        },
      },
      fontFamily: {
        sans: ['System'],
        mono: ['SpaceMono'],
      },
    },
  },
  plugins: [],
};
