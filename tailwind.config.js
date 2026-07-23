/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eefbff',
          100: '#d5f5ff',
          200: '#b3efff',
          300: '#7be3ff',
          400: '#38cdff',
          500: '#00f2fe',
          600: '#00b7d4',
          700: '#008ba4',
          800: '#076f84',
          900: '#0b5b6d',
          950: '#033748',
        },
        dark: {
          base: '#0B0F17',
          surface: '#131929',
          card: '#1A2333',
          border: '#233044',
          hover: '#253248',
        },
        neon: {
          cyan: '#00f2fe',
          purple: '#9333ea',
          emerald: '#10b981',
          amber: '#f59e0b',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'glow-cyan': '0 0 25px -5px rgba(0, 242, 254, 0.35)',
        'glow-purple': '0 0 25px -5px rgba(147, 51, 234, 0.35)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      }
    },
  },
  plugins: [],
}
