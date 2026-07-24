import type { Config } from 'tailwindcss';

/**
 * Design system for Oskar Plast.
 * Restrained, material-focused industrial palette: graphite ink, bone paper,
 * concrete neutrals, and a single controlled "resin aqua" accent used sparingly.
 * Colors are exposed as CSS variables (see globals.css) so motion/canvas code can read them too.
 */
const config: Config = {
  content: ['./src/**/*.{ts,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0C0E0F',
          soft: '#14181A',
          raised: '#1B2023',
        },
        graphite: '#22282B',
        steel: '#3C4348',
        concrete: '#7E8589',
        mist: '#B9BDBB',
        bone: '#EDEAE3',
        paper: '#F6F4EF',
        // Single controlled accent — reinforced-polyester "resin aqua".
        resin: {
          DEFAULT: '#0E7C86',
          deep: '#0A565E',
          bright: '#31C2CC',
          wash: '#E4F1F0',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.045em',
        tighter: '-0.03em',
        micro: '0.14em',
        macro: '0.28em',
      },
      fontSize: {
        // Fluid editorial scale
        'display-xl': ['clamp(3rem, 10vw, 9.5rem)', { lineHeight: '0.92', letterSpacing: '-0.04em' }],
        'display-lg': ['clamp(2.5rem, 7vw, 6rem)', { lineHeight: '0.96', letterSpacing: '-0.035em' }],
        'display-md': ['clamp(2rem, 4.5vw, 3.75rem)', { lineHeight: '1.0', letterSpacing: '-0.03em' }],
        'display-sm': ['clamp(1.5rem, 3vw, 2.5rem)', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'label': ['0.72rem', { lineHeight: '1', letterSpacing: '0.24em' }],
      },
      maxWidth: {
        shell: '96rem',
        prose: '42rem',
      },
      spacing: {
        section: 'clamp(5rem, 12vh, 11rem)',
        gutter: 'clamp(1.25rem, 5vw, 4rem)',
      },
      transitionTimingFunction: {
        // Motion tokens — controlled acceleration / natural deceleration.
        'entrance': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'exit': 'cubic-bezier(0.7, 0, 0.84, 0)',
        'signature': 'cubic-bezier(0.65, 0.05, 0, 1)',
      },
      keyframes: {
        'sheen': {
          '0%': { transform: 'translateX(-120%)' },
          '100%': { transform: 'translateX(220%)' },
        },
        'rise': {
          '0%': { opacity: '0', transform: 'translateY(1.5rem)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        sheen: 'sheen 2.4s ease-in-out infinite',
        rise: 'rise 0.9s cubic-bezier(0.16, 1, 0.3, 1) both',
      },
    },
  },
  plugins: [],
};

export default config;
