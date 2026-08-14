/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: { extend: {
    colors: { primary:'var(--color-primary)', 'primary-hover':'var(--color-primary-hover)', 'primary-soft':'var(--color-primary-soft)', background:'var(--color-background)', surface:'var(--color-surface)', 'surface-muted':'var(--color-surface-muted)', border:'var(--color-border)', ink:'var(--color-ink)', secondary:'var(--color-secondary)', muted:'var(--color-muted)', success:'var(--color-success)', 'success-soft':'var(--color-success-soft)', warning:'var(--color-warning)', 'warning-soft':'var(--color-warning-soft)', danger:'var(--color-danger)', 'danger-soft':'var(--color-danger-soft)', info:'var(--color-info)', 'info-soft':'var(--color-info-soft)' },
    fontFamily: { sans:['Inter','ui-sans-serif','system-ui','sans-serif'] }, borderRadius:{card:'16px'}
  }},
  plugins: [],
}

