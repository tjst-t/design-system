// tailwind.config.js — Design System tokens
// Meta Blue palette / Geist + Noto Sans JP

module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: '#ffffff',
          subtle:  '#f5f6f7',
          muted:   '#ebedf0',
        },
        border: {
          DEFAULT: '#dddfe2',
          strong:  '#bec3c9',
        },
        tx: {
          DEFAULT:   '#1c1e21',
          secondary: '#606770',
          tertiary:  '#8a8d91',
        },
        accent: {
          DEFAULT: '#1877f2',
          hover:   '#1466d4',
          subtle:  '#e7f3ff',
          border:  '#a3d0fb',
        },
        success: {
          DEFAULT: '#31a24c',
          subtle:  '#e9f7ed',
          border:  '#a8dbb5',
        },
        warning: {
          DEFAULT: '#f0960a',
          subtle:  '#fef4dc',
          border:  '#fad980',
        },
        danger: {
          DEFAULT: '#e4363a',
          subtle:  '#fdebeb',
          border:  '#f5aaac',
        },
        chart: {
          blue:   '#1877f2',
          green:  '#31a24c',
          amber:  '#f0960a',
          red:    '#e4363a',
          purple: '#a033ff',
          cyan:   '#00a3e0',
        },
      },
      borderRadius: {
        sm:   '2px',
        md:   '4px',
        lg:   '6px',
        xl:   '8px',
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
