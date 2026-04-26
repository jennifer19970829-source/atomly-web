import type { Config } from 'tailwindcss';

/**
 * Atomly Brand Tokens
 *
 * Visual direction LOCKED 2026-04-25:
 * - White background, black text, indigo accent
 * - System sans-serif (no custom font)
 * - Linear / Notion / Substack-level minimalist
 *
 * DO NOT add: dark mode, classic serif, gold/marble/warm theme
 * (See memory/feedback for design lessons learned)
 */
const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Atomly accent
        indigo: {
          DEFAULT: '#4F46E5',
          light: '#EEF0FF',
          dark: '#3730A3',
        },
        // Greyscale (5 steps)
        black: '#0A0A0A',
        grey: {
          1: '#525252',
          2: '#737373',
          3: '#D4D4D4',
          4: '#F5F5F5',
        },
        // Counter View accent
        amber: {
          DEFAULT: '#F59E0B',
          light: '#FEF3C7',
        },
      },
      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          'SF Pro Text',
          'Segoe UI',
          'Microsoft JhengHei',
          'PingFang TC',
          'sans-serif',
        ],
        mono: [
          'ui-monospace',
          'SFMono-Regular',
          'SF Mono',
          'Menlo',
          'monospace',
        ],
      },
      borderRadius: {
        'lg': '12px',
        'xl': '16px',
        '2xl': '20px',
      },
      maxWidth: {
        'app': '720px',
      },
    },
  },
  plugins: [],
};

export default config;
