/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'bg-primary': '#0a0a0b',
        'bg-secondary': '#111114',
        'bg-tertiary': '#1a1a20',
        'border-subtle': '#2a2a35',
        'text-primary': '#e4e4ec',
        'text-secondary': '#9898a8',
        'text-muted': '#686878',
        'accent': '#6c5ce7',
        'accent-hover': '#7d6ff0',
      }
    },
  },
  plugins: [],
}