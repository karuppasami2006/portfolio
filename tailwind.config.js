/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        solar: {
          yellow: '#FFD43B',
          orange: '#FF8C42',
          blue: '#35B8FF',
          cyan: '#36E0D0',
          mars: '#FF654F',
          jupiter: '#FFB15C',
          saturn: '#B79CFF',
          purple: '#7047FF',
          navy: '#080D25',
          white: '#FFFFFF',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'solar-glow': '0 0 36px -6px rgba(255, 212, 59, 0.45)',
        'cosmic-glow': '0 0 36px -6px rgba(112, 71, 255, 0.4)',
        'cyan-glow': '0 0 30px -6px rgba(54, 224, 208, 0.4)',
      },
    },
  },
  plugins: [],
}
