/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#faf5f0',
          100: '#f0e6d9',
          200: '#e0ccb3',
          300: '#cdaa85',
          400: '#bc8a5a',
          500: '#b07a42',
          600: '#a06835',
          700: '#84542c',
          800: '#6c4726',
          900: '#593d22',
        },
        secondary: {
          50: '#f6f6f6',
          100: '#e7e7e7',
          200: '#d1d1d1',
          300: '#b0b0b0',
          400: '#888888',
          500: '#6d6d6d',
          600: '#5d5d5d',
          700: '#4f4f4f',
          800: '#454545',
          900: '#3d3d3d',
        },
        accent: {
          500: '#c4a77d',
          600: '#b8956f',
        },
        wood: {
          light: '#deb887',
          medium: '#d2691e',
          dark: '#8b4513',
        }
      },
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
