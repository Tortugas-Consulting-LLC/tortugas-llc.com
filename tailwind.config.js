/** @type {import('tailwindcss').Config} */
// Tailwind supplies the reset and the `prose` styles for Markdown pages. Everything else is in
// assets/css/main.css.
module.exports = {
  content: ['./layouts/**/*.html', './content/**/*.{html,md}', './assets/js/**/*.js'],
  theme: {
    extend: {
      typography: {
        DEFAULT: {
          css: {
            '--tw-prose-body': 'var(--ink)',
            '--tw-prose-headings': 'var(--ink)',
            '--tw-prose-links': 'var(--ink)',
            '--tw-prose-bold': 'var(--ink)',
            '--tw-prose-bullets': 'var(--red)',
            maxWidth: '38em',
            fontSize: '19px',
            lineHeight: '1.6',
            h2: { fontWeight: '400', fontSize: '34px', lineHeight: '1.1', marginTop: '1.5em', marginBottom: '.5em' },
          },
        },
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}
