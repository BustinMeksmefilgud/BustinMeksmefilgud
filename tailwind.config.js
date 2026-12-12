/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      keyframes: {
        'bounce-x': {
          '0%, 100%': { transform: 'translateX(0)' },
          '50%': { transform: 'translateX(8px)' },
        },
        'slide-from-right': {
          from: { opacity: '0', transform: 'translateX(60px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        'slide-from-left': {
          from: { opacity: '0', transform: 'translateX(-60px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
      },
      animation: {
        'slide-from-right': 'slide-from-right 0.4s ease-out',
        'slide-from-left': 'slide-from-left 0.4s ease-out',
        'bounce-x': 'bounce-x 0.5s infinite',
      },
      display: ["group-hover"],
    },
  },
  plugins: [require("daisyui")],
}

