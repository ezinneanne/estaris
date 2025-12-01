/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Playfair Display', 'serif'], // Elegant headings
        sans: ['Lato', 'sans-serif'], // Readable body text
        cursive: ['Dancing Script', 'cursive'], // Dancing Script
      },
      colors: {
        theme: {
          dark: '#0B1120',    // Deep Navy (Main Background)
          card: '#162032',    // Slightly lighter (Card Background)
          cream: '#F3F4F6',   // Main Text (High Contrast)
          muted: '#9CA3AF',   // Secondary Text
          gold: '#C5A059',    // Barbing Accent
          orange: '#D97706',  // Restaurant Accent
        }
      },
    },
  },
  plugins: [],
}