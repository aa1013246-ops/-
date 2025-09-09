import type { Config } from 'tailwindcss';

export default {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#bd913b',
        secondary: '#DEDEDE',
        amber: {
          500: '#bd913b'
        }
      },
      fontFamily: {
        sans: ['var(--font-changa)']
      }
    }
  },
  plugins: [],
} satisfies Config;
