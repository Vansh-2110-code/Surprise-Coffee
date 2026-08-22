/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        onyx: {
          950: '#080808',
          900: '#0F0F0F',
          850: '#141414',
          800: '#1A1A1A',
          700: '#262626',
          600: '#333333',
          500: '#525252',
          400: '#737373',
          300: '#A3A3A3',
        },
        sand: {
          50: '#FAF8F5',
          100: '#F5F2EB',
          200: '#EEE9DF',
          300: '#E0D8CB',
          400: '#CFC3B0',
          500: '#B0A28C',
          600: '#8A7B66',
        },
        gold: {
          300: '#E6C665',
          400: '#D4AF37',
          500: '#B8860B',
          600: '#996F08',
          700: '#735306',
        },
        terracotta: {
          DEFAULT: '#C86D51',
          dark: '#A6553B',
          light: '#DE8970',
        },
        amber: {
          glow: '#E07A5F',
          dark: '#BD5338',
        },
        roast: {
          light: '#C4A482',
          medium: '#8B5A2B',
          dark: '#3D2314',
        }
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Playfair Display', 'Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'Plus Jakarta Sans', 'Inter', '-apple-system', 'sans-serif'],
        mono: ['var(--font-mono)', 'JetBrains Mono', 'Space Mono', 'monospace'],
      },
      letterSpacing: {
        'super-wide': '0.25em',
        'ultra-wide': '0.35em',
      },
      borderWidth: {
        'hairline': '0.5px',
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 12s linear infinite',
        'fade-in': 'fadeIn 0.6s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}
