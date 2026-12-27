// Los colores que usa el sitio pasan por variables CSS para poder cambiar de
// tema (claro / oscuro) sin duplicar utilidades en cada pagina.
const token = (name) => `rgb(var(${name}) / <alpha-value>)`;

module.exports = {
  content: ["./*.html", "./en/*.html", "./src/**/*.{html,js}"],
  theme: {
    extend: {
      fontFamily:{
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        'koulen':['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        "fragment-glare": ["Inter", 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        "fragment-text": ["Inter", 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        "fragment-sans": ["Inter", 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif']
      },
      colors: {
        negroColor: 'hsl(0, 0%, 4%)',
        grisColor: 'hsl(222, 10%, 20%)',
        white: token('--c-white'),
        slate: {
          50: token('--c-slate-50'),
          100: token('--c-slate-100'),
          200: token('--c-slate-200'),
          300: token('--c-slate-300'),
          400: token('--c-slate-400'),
          500: token('--c-slate-500'),
          600: token('--c-slate-600'),
          700: token('--c-slate-700'),
          800: token('--c-slate-800'),
          900: token('--c-slate-900'),
          950: token('--c-slate-950')
        },
        stone: {
          200: token('--c-stone-200')
        },
        orange: {
          50: token('--c-orange-50'),
          100: token('--c-orange-100'),
          600: token('--c-orange-600'),
          700: token('--c-orange-700'),
          800: token('--c-orange-800')
        },
        amber: {
          50: token('--c-amber-50'),
          100: token('--c-amber-100'),
          200: token('--c-amber-200'),
          500: token('--c-amber-500'),
          800: token('--c-amber-800')
        },
        red: {
          700: token('--c-red-700')
        },
        emerald: {
          500: token('--c-emerald-500')
        }
      }
    },
    borderWidth: {
      DEFAULT: '1px',
      '0': '0px',
      '2': '2px',
      '3': '3px',
      '4': '4px',
      '5': '5px',
      '6': '6px',
      '8': '8px',
    }
  }
}
