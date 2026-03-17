import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        accent: '#06B6D4',
        appbg: '#0F172A',
        card: '#1E293B',
        primary: '#22C55E',
      },
      fontFamily: {
        display: ['Poppins', 'sans-serif'],
        sans: ['Manrope', 'sans-serif'],
      },
      boxShadow: {
        panel: '0 20px 50px rgba(15, 23, 42, 0.35)',
      },
    },
  },
  plugins: [],
};

export default config;
