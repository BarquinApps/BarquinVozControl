/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bvc: {
          bg: '#0F172A',
          surface: '#1E293B',
          border: '#334155',
          blue: '#2563EB',
          cyan: '#38BDF8',
          green: '#22C55E',
          paypal: '#0070BA',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 3.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'wave-idle': 'waveIdle 1.6s ease-in-out infinite',
        'wave-active': 'waveActive 0.55s ease-in-out infinite',
      },
      keyframes: {
        waveIdle: {
          '0%, 100%': { transform: 'scaleY(0.35)', opacity: '0.55' },
          '50%': { transform: 'scaleY(0.85)', opacity: '0.95' },
        },
        waveActive: {
          '0%, 100%': { transform: 'scaleY(0.3)', opacity: '0.75' },
          '50%': { transform: 'scaleY(1.25)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
