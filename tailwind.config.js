/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#060913',
        navy: {
          950: '#070c1a',
          900: '#0c1222',
          850: '#10182b',
          800: '#162038',
        },
        electric: {
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
        },
        violetglow: {
          400: '#a78bfa',
          500: '#8b5cf6',
          600: '#7c3aed',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 40px -12px rgba(59, 130, 246, 0.35)',
        'glow-violet': '0 0 40px -12px rgba(139, 92, 246, 0.3)',
        card: '0 20px 50px -24px rgba(0, 0, 0, 0.7)',
      },
    },
  },
  plugins: [],
};
