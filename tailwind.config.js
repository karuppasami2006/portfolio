/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        shinobi: {
          navy: '#090B1A',
          violet: '#39206D',
          purple: '#8657FF',
          crimson: '#FF4D6D',
          moonlight: '#E6E8F2',
          cyan: '#27D8E8',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'chakra-glow': '0 0 32px -6px rgba(134, 87, 255, 0.45)',
        'cyan-glow': '0 0 26px -6px rgba(39, 216, 232, 0.4)',
        'crimson-glow': '0 0 26px -6px rgba(255, 77, 109, 0.4)',
      },
    },
  },
  plugins: [],
}
