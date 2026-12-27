/** @type {import('tailwindcss').Config} */
const v = (name) => `var(--${name})`

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: v('bg'), card: v('card'), ink: v('ink'), muted: v('muted'), edge: v('edge'),
        line: v('line'), field: v('field'), accent: v('accent'), night: '#0B0C0E',
      },
      fontFamily: { sans: ['"Lexend Variable"', 'system-ui', 'sans-serif'] },
      boxShadow: { lift: v('lift') },
    },
  },
  plugins: [],
}
