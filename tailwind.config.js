/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        space: {
          void: '#070B12',
          panel: '#0F1522',
          card: '#161F30',
          border: '#68778D',
          text: '#F1F5F9',
          muted: '#A8B3C4',
          cyan: '#22D3EE',
          amber: '#F59E0B',
          amberBright: '#FBBF24',
          coral: '#FB7185',
        },
      },
    },
  },
  plugins: [],
}
