/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    theme: {
      extend: {
        colors: {
          museumBg: '#06111D',
          museumCard: '#0C1624',
          museumGold: '#D4AF37',
          museumLightGold: '#F4D58D',
          museumText: '#F5F5F5',
          museumMuted: '#A8B3C2',
        },
        fontFamily: {
          serif: ['"Playfair Display"', 'serif'],
          sans: ['Poppins', 'sans-serif'],
        },
        borderColor: {
          goldFrame: 'rgba(212,175,55,0.25)',
        }
      },
    },
    plugins: [],
  }