/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      colors: {
        paper: '#F1EFEA',
        bone: '#E7E3DA',
        ink: '#131211',
        graphite: '#55524C',
        rule: '#CFCAC0',
        kiln: '#191715',
        ember: '#FF4F1A',
        'ember-deep': '#B5340B',
      },
      fontFamily: {
        sans: ['"Archivo Variable"', 'system-ui', 'sans-serif'],
        serif: ['"Newsreader Variable"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono Variable"', 'ui-monospace', 'monospace'],
      },
      screens: { xs: '480px' },
    },
  },
  plugins: [],
};
