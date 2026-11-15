import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: '#0052CC', hover: '#0043A8' },
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        card: 'var(--card)',
        'card-border': 'var(--card-border)',
        
        // Menggunakan CSS Variable agar otomatis berubah di Dark Mode
        ink: { DEFAULT: 'var(--ink)', muted: 'var(--ink-muted)' },
        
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
