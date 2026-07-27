/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
      colors: {
        // Светлая тёплая база, чтобы белый не бил по глазам
        bg: '#f2f1ee',
        surface: '#ffffff',
        line: '#e3e2de',
        ink: {
          DEFAULT: '#16181c', // заголовки и основной текст
          2: '#585d64', // подписи и абзацы
          3: '#8b9097', // метки, номера, вспомогательное
        },
      },
    },
  },
  plugins: [],
}
