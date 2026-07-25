/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // Enable class-based dark mode
  future: {
    hoverOnlyWhenSupported: true, // Prevents sticky hover states on iOS Safari touch
  },
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: '#C23B22', // Deep ember red / burnt orange
          hover: '#9B2F1B',
        },
        surface: {
          light: '#F9F8F6', // Warm off-white
          lightHover: '#F0EFEA',
          dark: '#1C1C1C', // Graphite / Layered dark
          darkHover: '#2A2A2A',
          cardLight: '#FFFFFF',
          cardDark: '#242424',
        },
        text: {
          light: '#222222', // Charcoal
          lightMuted: '#5C5A56',
          dark: '#EAEAEA',
          darkMuted: '#A0A0A0',
        }
      },
      fontFamily: {
        sans: ['Cairo', 'Inter', 'sans-serif'], // Arabic first, falls back to Inter
        inter: ['Inter', 'sans-serif'], // Explicitly for English when needed
      }
    },
  },
  plugins: [],
}
