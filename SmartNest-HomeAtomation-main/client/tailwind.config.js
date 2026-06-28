/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          light: '#5a4636',   // Medium Brown
          DEFAULT: '#2b1b12', // Dark Brown
          dark: '#1c140d',    // Dracula Brown
        },
        royal: {
          light: '#dcc7a1',   // Soft Beige / Light Gold
          DEFAULT: '#c59d75', // Warm Gold
          dark: '#b88d5a',    // Caramel Brown
        },
        offwhite: {
          light: '#ffffff',
          DEFAULT: '#faf8f5', // Off-White / Milk
          dark: '#f6f3ee',    // Warm White
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'sans-serif'],
      },
      backgroundImage: {
        'blue-gradient': 'linear-gradient(to right, #2b1b12, #b88d5a, #c59d75)', // Warm luxury gradient
        'glass-gradient': 'linear-gradient(135deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.01))',
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(43, 27, 18, 0.08)',
        'glass-sm': '0 4px 16px 0 rgba(43, 27, 18, 0.05)',
      }
    },
  },
  plugins: [],
}
