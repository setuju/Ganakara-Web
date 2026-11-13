import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: '#0052CC', hover: '#0043A8' },
        ink: { DEFAULT: '#0F172A', muted: '#64748B' },
        surface: { DEFAULT: '#F8FAFC', card: '#FFFFFF', border: '#E2E8F0' },
        semantic: { income: '#10B981', expense: '#EF4444' },
        ai: { DEFAULT: '#6366F1', glow: '#06B6D4' }
      },
      fontFamily: {
        sans: ['system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
