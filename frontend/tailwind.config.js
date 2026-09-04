/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Deep indigo/navy primary — richer, darker anchors for premium feel
        primary: {
          50:  '#eef2ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca',
          800: '#3730a3',
          900: '#312e81',
          950: '#1e1b4b',
        },
        // Amber/gold accent — single accent for CTAs & highlights
        accent: {
          50:  '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
        },
        // Emerald success — for "Selected", "Applied" status states
        success: {
          50:  '#ecfdf5',
          100: '#d1fae5',
          200: '#a7f3d0',
          300: '#6ee7b7',
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
        },
        // Warm neutral surface backgrounds
        surface: {
          DEFAULT: '#fafaf9',
          50:  '#fafaf9',
          100: '#f5f5f4',
          200: '#e7e5e4',
          300: '#d6d3d1',
        },
      },
      fontFamily: {
        sans:    ['Inter', 'system-ui', 'sans-serif'],
        display: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'mesh-hero': `
          radial-gradient(at 20% 20%, hsla(249,100%,18%,1) 0px, transparent 55%),
          radial-gradient(at 80% 10%, hsla(245,70%,32%,1) 0px, transparent 45%),
          radial-gradient(at 50% 90%, hsla(248,60%,24%,1) 0px, transparent 50%),
          radial-gradient(at 90% 70%, hsla(38,100%,50%,0.12) 0px, transparent 40%)
        `,
      },
      animation: {
        'float':        'float 8s ease-in-out infinite',
        'float-slow':   'float 12s ease-in-out infinite reverse',
        'fade-in-up':   'fadeInUp 0.6s ease-out forwards',
        'pulse-dot':    'pulseDot 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer':      'shimmer 2s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) scale(1)' },
          '50%':      { transform: 'translateY(-24px) scale(1.04)' },
        },
        fadeInUp: {
          '0%':   { opacity: '0', transform: 'translateY(28px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseDot: {
          '0%, 100%': { opacity: '1' },
          '50%':      { opacity: '0.4' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      boxShadow: {
        'card':       '0 1px 3px rgba(30,27,75,0.06), 0 4px 16px rgba(30,27,75,0.07)',
        'card-hover': '0 4px 8px rgba(30,27,75,0.08), 0 12px 32px rgba(30,27,75,0.14)',
        'btn-glow':   '0 0 0 3px rgba(99,102,241,0.25)',
        'btn-amber':  '0 4px 20px rgba(245,158,11,0.35)',
        'glass':      '0 8px 32px rgba(30,27,75,0.12), inset 0 1px 0 rgba(255,255,255,0.1)',
        'navbar':     '0 1px 0 rgba(30,27,75,0.08), 0 4px 16px rgba(30,27,75,0.04)',
      },
    },
  },
  plugins: [],
};
