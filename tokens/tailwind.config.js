// tailwind.config.js — Design System tokens
// Fog palette / Geist + Noto Sans JP

module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: '#ffffff',
          subtle:  '#f9f9f8',
          muted:   '#f2f1ef',
        },
        border: {
          DEFAULT: '#e8e7e5',
          strong:  '#d0cecc',
        },
        tx: {
          DEFAULT:   '#1a1917',
          secondary: '#706e6b',
          tertiary:  '#a09e9b',
        },
        accent: {
          DEFAULT: '#6e7fc4',
          hover:   '#5768ad',
          subtle:  '#f4f5fb',
          border:  '#d4d8ef',
        },
        success: {
          DEFAULT: '#5c9e7e',
          subtle:  '#f3f9f6',
          border:  '#c1ddd1',
        },
        warning: {
          DEFAULT: '#b08a3e',
          subtle:  '#fdf8ee',
          border:  '#e8d4a0',
        },
        danger: {
          DEFAULT: '#c06060',
          subtle:  '#fdf3f3',
          border:  '#e8bfbf',
        },
        chart: {
          blue:   '#6e7fc4',
          green:  '#5c9e7e',
          amber:  '#b08a3e',
          red:    '#c06060',
          purple: '#9b7fc4',
          cyan:   '#4a9ec4',
        },
      },
      borderRadius: {
        sm:   '4px',
        md:   '6px',
        lg:   '8px',
        xl:   '12px',
        full: '9999px',
      },
      boxShadow: {
        sm: '0 1px 2px rgba(0,0,0,0.05)',
        md: '0 1px 4px rgba(0,0,0,0.07), 0 1px 2px rgba(0,0,0,0.04)',
        lg: '0 4px 12px rgba(0,0,0,0.08), 0 1px 3px rgba(0,0,0,0.05)',
      },
      fontFamily: {
        sans: ["'Geist'", "'Noto Sans JP'", 'system-ui', 'sans-serif'],
        mono: ["'GeistMono'", "'JetBrains Mono'", 'ui-monospace', 'monospace'],
      },
      fontSize: {
        'label': ['11px', { fontWeight: '500', letterSpacing: '0.03em' }],
        'body-sm': ['12px', { lineHeight: '1.5' }],
        'body': ['13px', { lineHeight: '1.6' }],
        'heading-s': ['13px', { fontWeight: '600', letterSpacing: '-0.01em' }],
        'heading-m': ['16px', { fontWeight: '600', letterSpacing: '-0.02em' }],
        'heading-l': ['20px', { fontWeight: '600', letterSpacing: '-0.03em' }],
      },
      spacing: {
        '1': '4px',
        '2': '8px',
        '3': '12px',
        '4': '16px',
        '5': '24px',
        '6': '32px',
      },
    },
  },
  plugins: [],
}
