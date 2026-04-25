/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Clinical Trust Palette
        clinical: {
          'bg': '#F8FAFC',
          'primary': '#0891B2',
          'secondary': '#7C3AED',
          'alert': '#E11D48',
          'success': '#10B981',
          'warning': '#F59E0B',
          'text-dark': '#1E293B',
          'text-light': '#64748B',
          'border': '#E2E8F0',
        },
        // Dark mode variants for dashboard
        navy: {
          900: '#0A1022',
          800: '#111A33',
          700: '#172545',
        },
        neon: {
          blue: '#31C7FF',
        },
        brand: {
          50:  '#EFF6FF',
          100: '#DBEAFE',
          200: '#BFDBFE',
          300: '#93C5FD',
          400: '#60A5FA',
          500: '#3B82F6',
          600: '#2563EB',
          700: '#1D4ED8',
          800: '#1E40AF',
          900: '#1E3A8A',
          950: '#0F2057',
        },
        surface: {
          0:   '#FFFFFF',
          50:  '#F8FAFF',
          100: '#F0F4FF',
          200: '#E4EBFF',
          300: '#C7D6FF',
        },
        ink: {
          900: '#0F172A',
          700: '#1E293B',
          500: '#475569',
          400: '#64748B',
          300: '#94A3B8',
          200: '#CBD5E1',
          100: '#E2E8F0',
        },
        risk: {
          low:    '#10B981',
          medium: '#F59E0B',
          high:   '#EF4444',
        },
      },
      fontFamily: {
        sans:    ['Manrope', 'system-ui', 'sans-serif'],
        display: ['Sora', 'Manrope', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'card':   '0 1px 3px rgba(15,32,87,0.06), 0 4px 16px rgba(15,32,87,0.08)',
        'card-lg':'0 4px 12px rgba(15,32,87,0.08), 0 16px 48px rgba(15,32,87,0.12)',
        'blue':   '0 4px 20px rgba(37,99,235,0.25)',
        'blue-lg':'0 8px 32px rgba(37,99,235,0.35)',
        'glass':  '0 8px 30px rgba(10,16,34,0.35)',
        'inner':  'inset 0 2px 4px rgba(15,32,87,0.06)',
      },
      animation: {
        'fade-up':   'fadeUp 0.5s ease both',
        'fade-in':   'fadeIn 0.4s ease both',
        'spin-slow': 'spin 8s linear infinite',
        'float':     'float 5s ease-in-out infinite',
        'pulse-ring':'pulseRing 2s ease-in-out infinite',
        'shimmer':   'shimmer 1.8s infinite',
        'draw':      'draw 1s ease forwards',
      },
      keyframes: {
        fadeUp:  { from: { opacity: 0, transform: 'translateY(24px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
        fadeIn:  { from: { opacity: 0 }, to: { opacity: 1 } },
        float:   { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-12px)' } },
        pulseRing: { '0%,100%': { boxShadow: '0 0 0 0 rgba(37,99,235,0.3)' }, '50%': { boxShadow: '0 0 0 12px rgba(37,99,235,0)' } },
        shimmer: { '0%': { backgroundPosition: '-600px 0' }, '100%': { backgroundPosition: '600px 0' } },
        draw:    { from: { strokeDashoffset: 283 }, to: { strokeDashoffset: 0 } },
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
    },
  },
  plugins: [],
};
