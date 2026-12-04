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
        // concept sites (each brand keeps its own type; all SIL OFL, self-hosted with Fontsource)
        bodoni: ['"Bodoni Moda Variable"', 'Didot', 'serif'],
        jost: ['"Jost Variable"', 'system-ui', 'sans-serif'],
        fraunces: ['"Fraunces Variable"', 'Georgia', 'serif'],
        cormorant: ['"Cormorant Variable"', 'Georgia', 'serif'],
        grotesk: ['"Space Grotesk Variable"', 'system-ui', 'sans-serif'],
        archivo: ['"Archivo Variable"', 'Helvetica', 'Arial', 'sans-serif'],
      },
      screens: { xs: '480px' },
      transitionTimingFunction: { out: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    },
  },
  plugins: [],
};
