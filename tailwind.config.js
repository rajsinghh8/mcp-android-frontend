/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: { extend: {
    colors: { primary:'#2563EB', 'primary-hover':'#1D4ED8', 'primary-soft':'#DBEAFE', background:'#F8FAFC', surface:'#FFFFFF', 'surface-muted':'#F1F5F9', border:'#E2E8F0', ink:'#0F172A', secondary:'#475569', muted:'#94A3B8', success:'#16A34A', 'success-soft':'#DCFCE7', warning:'#D97706', 'warning-soft':'#FEF3C7', danger:'#DC2626', 'danger-soft':'#FEE2E2', info:'#0891B2', 'info-soft':'#CFFAFE' },
    fontFamily: { sans:['Inter','ui-sans-serif','system-ui','sans-serif'] }, borderRadius:{card:'16px'}
  }},
  plugins: [],
}

