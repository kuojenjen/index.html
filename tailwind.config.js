module.exports = {
  content: ['./index.html'],
  theme: {
    extend: {
      colors: {
        space: { 950: '#05070d', 900: '#0a0f1c', 800: '#111827', 700: '#1a2335', 600: '#243049' },
        neon: { cyan: '#22d3ee', violet: '#a78bfa', lime: '#a3e635', amber: '#fbbf24', rose: '#fb7185' }
      },
      fontFamily: { mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'] }
    }
  }
};
