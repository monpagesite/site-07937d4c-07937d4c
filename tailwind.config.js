/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        Primary: '#FF6B35',
        Secondary: '#0D7377',
        Accent: '#FFA559',
        Background: '#FFF8F0',
        Surface: '#FFEEDD',
        Text: '#2C2416',
        'Text-muted': '#6B5D4F',
        Border: '#E8D5C4',
        Success: '#41B06E',
      },
      fontFamily: {
        sans: ['Hind Siliguri', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'lg': '0 10px 30px rgba(44, 36, 22, 0.08)',
        'xl': '0 20px 40px rgba(44, 36, 22, 0.12)',
        '2xl': '0 25px 50px rgba(44, 36, 22, 0.15)',
      },
    },
  },
  plugins: [],
}
