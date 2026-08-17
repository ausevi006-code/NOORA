import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        noora: {
          bg: '#FBF8F5',
          surface: '#FFFCFA',
          'surface-soft': '#F7F1EE',
          text: '#302A2C',
          'text-secondary': '#6F6568',
          'text-muted': '#887D80',
          wine: '#74324B',
          'wine-dark': '#542337',
          'wine-light': '#E8D3DA',
          blush: '#F4E1DE',
          'dusty-rose': '#D6B7B8',
          lavender: '#DDD2E5',
          'lavender-light': '#F0EBF3',
          sage: '#C9D2C2',
          'sage-light': '#EDF1E9',
          peach: '#E7C6B5',
          'peach-light': '#F8E7DC',
          'powder-blue': '#C9D9E3',
          'blue-light': '#EDF4F7',
          almond: '#E6D7CB',
          'almond-light': '#F2E9E2',
          border: '#E8DEDB',
        },
      },
      fontFamily: {
        serif: ['Georgia', 'Cambria', 'Times New Roman', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        'card': '20px',
        'card-lg': '26px',
      },
    },
  },
  plugins: [],
};

export default config;
