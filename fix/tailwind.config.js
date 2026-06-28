export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#5468E7',
        'primary-dark': '#4456C9',
        secondary: '#C897E4',
        dark: '#151530',
        'dark-navy': '#232340',
        'light-bg': '#F4F3FF',
        'accent-pink': '#FFC7DF',
        'accent-orange': '#FFBA79',
        'accent-purple': '#9A97ED',
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
