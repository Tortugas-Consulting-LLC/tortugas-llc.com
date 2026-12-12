/** @type {import('tailwindcss').Config} */
// Tortugas brand tokens: Carapace identity, Tide palette (brand/BRAND.md v1.0).
module.exports = {
  content: [
    './layouts/**/*.html',
    './content/**/*.{html,md}',
    './assets/js/**/*.js',
  ],
  theme: {
    extend: {
      colors: {
        tide: { DEFAULT: '#0B4F4C', hover: '#0E625E' },
        coral: { DEFAULT: '#FF6A3D', text: '#B23C14' },
        seaglass: '#A8DCCF',
        shell: '#F6F4EF',
        abyss: { DEFAULT: '#0A1F1E', raised: '#102B29' },
        ink: '#0D1A19',
        muted: { DEFAULT: '#4B5856', dark: '#A9BDB9' },
        line: { DEFAULT: '#DCE3E0', dark: '#22403D' },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
      borderRadius: {
        tag: '6px',
        btn: '10px',
        card: '18px',
      },
      maxWidth: {
        site: '1180px',
      },
      boxShadow: {
        card: '0 1px 0 rgba(13, 26, 25, .06), 0 12px 32px -16px rgba(13, 26, 25, .25)',
        float: '0 24px 50px -24px rgba(0, 0, 0, .5), 0 0 0 1px rgba(127, 127, 127, .15)',
      },
      letterSpacing: {
        display: '-0.02em',
      },
      typography: ({ theme }) => ({
        tortugas: {
          css: {
            '--tw-prose-body': theme('colors.ink'),
            '--tw-prose-headings': theme('colors.ink'),
            '--tw-prose-links': theme('colors.tide.DEFAULT'),
            '--tw-prose-bold': theme('colors.ink'),
            '--tw-prose-bullets': theme('colors.tide.DEFAULT'),
            '--tw-prose-counters': theme('colors.muted.DEFAULT'),
            '--tw-prose-hr': theme('colors.line.DEFAULT'),
            '--tw-prose-quotes': theme('colors.ink'),
            '--tw-prose-quote-borders': theme('colors.seaglass'),
            'h1, h2, h3, h4': {
              fontFamily: theme('fontFamily.display').join(', '),
              fontWeight: '600',
              letterSpacing: '-0.015em',
            },
          },
        },
      }),
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
    require('@tailwindcss/forms'),
  ],
}
