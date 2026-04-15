/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        baseBg: '#090D14',
        cardBg: '#121722',
        borderDark: '#1E2532',
        borderLight: '#2C3545',
        primaryBlue: '#4F8AFA',
        primaryBlueHover: '#3B72E5',
        textBright: '#F8FAFC',
        textMuted: '#94A3B8',
        textDarker: '#64748B',
        infoOrangeBg: '#2A1F1B',
        infoOrangeText: '#F59E0B',
        successBoxBg: '#181E2C',
        successIcon: '#60A5FA'
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
      boxShadow: {
        'glow': '0 0 40px -10px rgba(79, 138, 250, 0.4)',
        'inner-glow': 'inset 0 0 20px rgba(79, 138, 250, 0.05)'
      }
    },
  },
  plugins: [],
}
