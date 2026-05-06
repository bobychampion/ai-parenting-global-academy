import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './context/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#050F1E',
        primary: '#0B1F3A',
        accent: '#00F5D4',
        'accent-dim': '#00C4AA',
        'accent-muted': 'rgba(0,245,212,0.12)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 24px rgba(0,245,212,0.35)',
        'glow-lg': '0 0 60px rgba(0,245,212,0.4)',
        'glow-sm': '0 0 12px rgba(0,245,212,0.25)',
        card: '0 4px 32px rgba(0,0,0,0.5)',
      },
      backgroundImage: {
        'radial-glow':
          'radial-gradient(ellipse at 50% 0%, rgba(0,245,212,0.12) 0%, transparent 65%)',
        'radial-glow-right':
          'radial-gradient(ellipse at 90% 50%, rgba(0,245,212,0.08) 0%, transparent 60%)',
        'gradient-accent': 'linear-gradient(135deg, #00F5D4 0%, #00b8a0 100%)',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        glowPulse: {
          '0%,100%': { boxShadow: '0 0 20px rgba(0,245,212,0.3)' },
          '50%': { boxShadow: '0 0 50px rgba(0,245,212,0.6)' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.5s ease-out both',
        'fade-in': 'fadeIn 0.3s ease-out both',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
        float: 'float 4s ease-in-out infinite',
        scan: 'scan 6s linear infinite',
      },
    },
  },
  plugins: [],
}
export default config
