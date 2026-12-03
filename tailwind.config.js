/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/**/*.{html,ts}'
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        canvas: {
          light: '#FAF9F6',
          dark: '#0C0D10',
        },
        surface: {
          light: '#FFFFFF',
          dark: '#14161B',
        },
        accent: {
          DEFAULT: '#0F766E',
          light: '#0D9488',
          dark: '#2DD4BF',
        },
      },
    },
  },
  plugins: [],
};
