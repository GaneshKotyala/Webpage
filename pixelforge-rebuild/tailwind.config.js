/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#F6F3EE',
        paper: '#FBFAF7',
        ink: '#1C1B19',
        'ink-soft': '#5E5A54',
        'ink-mute': '#8B857C',
        taupe: '#A89A86',
        'taupe-deep': '#7A6D5C',
        line: 'rgba(28,27,25,0.12)',
      },
      fontFamily: {
        display: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['Geist', 'Inter', 'system-ui', 'sans-serif'],
        bodoni: ['"Bodoni Moda"', 'Didot', 'serif'],
        fraunces: ['Fraunces', 'Georgia', 'serif'],
        cormorant: ['"Cormorant"', 'Georgia', 'serif'],
        jost: ['Jost', 'system-ui', 'sans-serif'],
        grotesk: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
        archivo: ['Archivo', 'Helvetica', 'Arial', 'sans-serif'],
      },
      letterSpacing: { label: '0.18em' },
      transitionTimingFunction: { out: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    },
  },
  plugins: [],
};
