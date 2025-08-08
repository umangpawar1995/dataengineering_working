/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: 'var(--color-border)', /* Subtle gray border */
        input: 'var(--color-input)', /* Surface color for inputs */
        ring: 'var(--color-ring)', /* Primary purple for focus rings */
        background: 'var(--color-background)', /* GitHub-inspired dark background */
        foreground: 'var(--color-foreground)', /* High contrast white */
        primary: {
          DEFAULT: 'var(--color-primary)', /* Core brand purple */
          foreground: 'var(--color-primary-foreground)', /* White text on purple */
        },
        secondary: {
          DEFAULT: 'var(--color-secondary)', /* Deeper purple */
          foreground: 'var(--color-secondary-foreground)', /* White text on secondary */
        },
        destructive: {
          DEFAULT: 'var(--color-destructive)', /* Clear red for errors */
          foreground: 'var(--color-destructive-foreground)', /* White text on red */
        },
        muted: {
          DEFAULT: 'var(--color-muted)', /* Darker surface for muted elements */
          foreground: 'var(--color-muted-foreground)', /* Muted gray text */
        },
        accent: {
          DEFAULT: 'var(--color-accent)', /* Lighter purple */
          foreground: 'var(--color-accent-foreground)', /* Dark text on light accent */
        },
        popover: {
          DEFAULT: 'var(--color-popover)', /* Surface color */
          foreground: 'var(--color-popover-foreground)', /* High contrast white */
        },
        card: {
          DEFAULT: 'var(--color-card)', /* Surface color */
          foreground: 'var(--color-card-foreground)', /* High contrast white */
        },
        success: {
          DEFAULT: 'var(--color-success)', /* GitHub-inspired green */
          foreground: 'var(--color-success-foreground)', /* White text on green */
        },
        warning: {
          DEFAULT: 'var(--color-warning)', /* Warm amber */
          foreground: 'var(--color-warning-foreground)', /* Dark text on warning */
        },
        error: {
          DEFAULT: 'var(--color-error)', /* Clear red for errors */
          foreground: 'var(--color-error-foreground)', /* White text on error */
        },
        surface: {
          DEFAULT: 'var(--color-surface)', /* Elevated surface color */
          foreground: 'var(--color-surface-foreground)', /* High contrast white */
        },
        'text-primary': 'var(--color-text-primary)', /* High contrast white */
        'text-secondary': 'var(--color-text-secondary)', /* Muted gray */
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1' }],
        '6xl': ['3.75rem', { lineHeight: '1' }],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      backdropBlur: {
        'xs': '2px',
        'sm': '4px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
      },
      animation: {
        'shimmer': 'shimmer 2s linear infinite',
        'pulse-soft': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      transitionDuration: {
        '150': '150ms',
        '200': '200ms',
        '300': '300ms',
      },
      transitionTimingFunction: {
        'ease-out': 'cubic-bezier(0, 0, 0.2, 1)',
        'ease-in-out': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      zIndex: {
        '999': '999',
        '1000': '1000',
        '1100': '1100',
        '1150': '1150',
        '1200': '1200',
      },
      boxShadow: {
        'dark-sm': '0 1px 3px rgba(0, 0, 0, 0.3)',
        'dark-md': '0 4px 12px rgba(0, 0, 0, 0.4)',
        'dark-lg': '0 10px 25px rgba(0, 0, 0, 0.5)',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
    require('tailwindcss-animate'),
  ],
}