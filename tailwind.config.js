/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      colors: {
        app: 'var(--bg-app)',
        card: 'var(--bg-card)',
        subtle: 'var(--bg-subtle)',
        'subtle-hover': 'var(--bg-subtle-hover)',
        main: 'var(--text-primary)',
        muted: 'var(--text-secondary)',
        sage: {
          DEFAULT: 'var(--accent-primary)',
          hover: 'var(--accent-primary-hover)',
          soft: 'var(--bg-subtle)',
          ring: 'var(--accent-ring)',
        },
        terracotta: {
          DEFAULT: 'var(--accent-terracotta)',
          soft: 'var(--bg-terracotta)',
        },
        line: 'var(--border-subtle)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.25rem',
      },
      boxShadow: {
        soft: '0 1px 2px rgba(35, 43, 39, 0.04), 0 4px 16px rgba(35, 43, 39, 0.04)',
        elevated: '0 4px 20px rgba(35, 43, 39, 0.08)',
      },
    },
  },
  plugins: [],
};
