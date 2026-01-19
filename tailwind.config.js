/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'sunshine': '#FF69B4',
        'sky': '#4A90E2',
        'mint': '#87CEEB',
        'bubblegum': '#FF1493',
        'purple-magic': '#6495ED',
        'orange-pop': '#FF69B4',
      },
      borderRadius: {
        'bubble': '2rem',
      },
    },
  },
  plugins: [],
};
