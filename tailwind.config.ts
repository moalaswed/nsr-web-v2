import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#0000FF',
          sky: '#1CBCE8',
          cyan: '#00FFFF',
        },
      },
      fontFamily: {
        sans: ['var(--font-cairo)', 'Cairo', 'Instrument Sans', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        cairo: ['var(--font-cairo)', 'Cairo', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #0000FF 0%, #1CBCE8 50%, #00FFFF 100%)',
        'gradient-divider': 'linear-gradient(to right, #0000FF, #00FFFF)',
      },
      boxShadow: {
        'brand-blue': '0 0 25px rgba(0, 0, 255, 0.3)',
        'brand-sky': '0 0 25px rgba(28, 188, 232, 0.3)',
        'brand-cyan': '0 0 25px rgba(0, 255, 255, 0.3)',
        'card-hover': '0 20px 40px -15px rgba(28, 188, 232, 0.15)',
      },
      keyframes: {
        'marquee-left': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-right': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0)' },
        },
        'reveal-up': {
          '0%': { transform: 'translateY(100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-8px) rotate(2deg)' },
        },
      },
      animation: {
        'marquee-left': 'marquee-left 40s linear infinite',
        'marquee-right': 'marquee-right 40s linear infinite',
        'reveal-up': 'reveal-up 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'float': 'float 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}

export default config
