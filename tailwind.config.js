/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: 'class',
  theme: {
    // Ostrý (sharp) dizajn — NULOVÉ zaoblenie na celej CRM. Každá `rounded-*`
    // utilita (vrátane rounded-full a fs tokenov) sa rozlišuje na 0.
    borderRadius: {
      none: '0', sm: '0', DEFAULT: '0', md: '0', lg: '0', xl: '0',
      '2xl': '0', '3xl': '0', full: '0',
      'fs-sm': '0', fs: '0', 'fs-lg': '0', 'fs-xl': '0',
    },
    extend: {
      colors: {
        // ── Identita / navigácia — modrá (fs-blue #173A6B) ───────────────────
        navy: {
          50: '#ECF1F8',
          100: '#D5E0EF',
          200: '#AAC1DE',
          300: '#7A9CC8',
          400: '#4C76AE',
          500: '#28548C',
          600: '#173A6B',
          700: '#122F57',
          800: '#0E2543',
          900: '#0B1D34',
          950: '#060F1C',
        },
        // ── CTA / akcie / urgencia / zľavy — červená (fs-red #D32D2A) ─────────
        brand: {
          50: '#FCEBEA',
          100: '#F9D2D1',
          200: '#F2A9A7',
          300: '#E97D7A',
          400: '#E0524F',
          500: '#D8403C',
          600: '#D32D2A',
          700: '#B0211E',
          800: '#8E1B19',
          900: '#6F1715',
          950: '#3E0908',
        },
        // ── Neutrály — text/plochy/bordery (light-first, fs-grey) ─────────────
        ink: {
          50: '#F5F6F8',
          100: '#EDEFF2',
          200: '#E3E6EC',
          300: '#CDD2DB',
          400: '#9AA1AE',
          500: '#6B7280',
          600: '#4B5563',
          700: '#2C3340',
          800: '#1A2230',
          900: '#0E1320',
          950: '#05101D',
        },
        // ── Priame fs aliasy (zhodné s frontend design systémom) ─────────────
        'fs-blue': '#173A6B',
        'fs-red': '#D32D2A',
        'fs-ink': '#05101D',
        'fs-white': '#FFFFFF',
        'fs-grey-50': '#F5F6F8',
        'fs-grey-200': '#E3E6EC',
        'fs-success': '#1E9E5A',
        'fs-success-700': '#157A3C',
        'fs-warning': '#F59E0B',
        'fs-warning-700': '#B45309',
      },
      fontFamily: {
        // Jeden font na celej CRM — Montserrat (zhodné s frontend eshopom)
        sans: ['Montserrat', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Montserrat', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-sm': ['clamp(1.75rem, 1.20rem + 2.6vw, 2.5rem)', { lineHeight: '1.08', letterSpacing: '-0.01em' }],
        'display-md': ['clamp(2.25rem, 1.40rem + 4.0vw, 3.75rem)', { lineHeight: '1.04', letterSpacing: '-0.015em' }],
        'display-lg': ['clamp(2.75rem, 1.50rem + 6.0vw, 5rem)', { lineHeight: '1.0', letterSpacing: '-0.02em' }],
      },
      boxShadow: {
        // soft/card ostávajú (používa ich .card a Modal) — premapované na fs hodnoty
        soft: '0 1px 2px 0 rgb(14 19 32 / 0.06)',
        card: '0 4px 16px -4px rgb(14 19 32 / 0.12)',
        'fs-sm': '0 1px 2px 0 rgb(14 19 32 / 0.06)',
        fs: '0 2px 8px -2px rgb(14 19 32 / 0.10)',
        'fs-card': '0 4px 16px -4px rgb(14 19 32 / 0.12)',
        'fs-lg': '0 12px 32px -8px rgb(14 19 32 / 0.18)',
      },
      transitionTimingFunction: {
        fs: 'cubic-bezier(0.16, 1, 0.3, 1)',
        'fs-out': 'cubic-bezier(0.7, 0, 0.84, 0)',
      },
      transitionDuration: {
        xs: '120ms',
        sm: '200ms',
        md: '400ms',
        lg: '700ms',
      },
    },
  },
  plugins: [],
}
