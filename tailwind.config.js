/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ocean: {
          950: '#020c1b',
          900: '#0a192f',
          800: '#112240',
          700: '#1d3461',
          600: '#1e4d8c',
        },
        slatealert: '#8892b0',
        neon: {
          cyan:  '#64ffda',
          amber: '#ffc107',
          coral: '#ff6b6b',
          blue:  '#57cbff',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'glow-cyan':  '0 0 15px rgba(100,255,218,0.3)',
        'glow-coral': '0 0 15px rgba(255,107,107,0.4)',
        'glow-amber': '0 0 15px rgba(255,193,7,0.35)',
      },
      animation: {
        'spin-slow': 'spin 6s linear infinite',
      },
    },
  },
  safelist: [
    'bg-neon-cyan','bg-neon-amber','bg-neon-coral','bg-neon-blue',
    'text-neon-cyan','text-neon-amber','text-neon-coral','text-neon-blue',
    'border-neon-cyan','border-neon-amber','border-neon-coral','border-neon-blue',
    'shadow-glow-cyan','shadow-glow-coral','shadow-glow-amber',
    'animate-ping','animate-pulse','animate-spin-slow',
  ],
  plugins: [],
}
