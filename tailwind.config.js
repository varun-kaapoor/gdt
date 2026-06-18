/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      colors: {
        gdt: {
          yellow: '#fbbf24',
          blue:   '#3b82f6',
          red:    '#f87171',
          green:  '#22c55e',
          teal:   '#14b8a6',
        }
      }
    },
  },
  plugins: [],
}
