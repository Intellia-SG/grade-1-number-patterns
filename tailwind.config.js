/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Fredoka"', 'Nunito', 'sans-serif'],
        body: ['Nunito', 'system-ui', 'sans-serif'],
      },
      colors: {
        wonder: '#c084fc',
        story: '#fb923c',
        explore: '#00e5ff',
        learn: '#ff4081',
        practice: '#00e676',
        challenge: '#ffc107',
        celebration: '#818cf8',
        gold: '#ffd54f',
        'neon-cyan': '#00e5ff',
      }
    },
  },
  plugins: [],
};
