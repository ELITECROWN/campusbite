/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        odoo: {
          lightBg: '#FFFFFF',
          panel: '#F9FAFB',
          mintTint: '#F4FBF7',
          mintSoft: '#DCFCE7',
          mintDeep: '#16A34A',
          green: '#22C55E',
          heading: '#334155',
          body: '#64748B',
          border: '#E2E8F0',
          darkBg: '#0F172A',
          darkCard: '#1E293B',
          darkBorder: '#334155',
          darkHeading: '#F1F5F9',
          darkBody: '#94A3B8'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'odoo-subtle': '0 1px 3px 0 rgba(0, 0, 0, 0.05), 0 1px 2px -1px rgba(0, 0, 0, 0.03)',
        'odoo-card': '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -2px rgba(0, 0, 0, 0.03)',
        'odoo-hover': '0 10px 15px -3px rgba(34, 197, 94, 0.08), 0 4px 6px -4px rgba(34, 197, 94, 0.04)',
      }
    },
  },
  plugins: [],
}
