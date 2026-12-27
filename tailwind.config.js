/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#0B0D0F',
          secondary: '#121619',
          card: '#171C1F',
        },
        text: {
          primary: '#F5F7F5',
          secondary: '#A0AAA5',
        },
        accent: {
          DEFAULT: '#B7F34A',
          hover: '#C8F86E',
          muted: 'rgba(183, 243, 74, 0.12)',
        },
        border: {
          subtle: '#232A2E',
          strong: '#30393E',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 30px -8px rgba(183, 243, 74, 0.28)',
        'glow-sm': '0 0 18px -6px rgba(183, 243, 74, 0.22)',
      },
    },
  },
  plugins: [],
}
