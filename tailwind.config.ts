import type { Config } from 'tailwindcss'

export default {
  content: [
    './app/**/*.{vue,js,ts}',
    './components/**/*.{vue,js,ts}',
  ],
  theme: {
    extend: {
      colors: {
        // ── Backgrounds ──────────────────────────────
        ivory:    '#F2EDE5', // off-white principal (papel timbrado)
        cream:    '#E8E2D9', // off-white secundário
        kraft:    '#C9B89A', // neutro médio (capa caderno)
        warm:     '#F9F6F2',
        // ── Charcoal scale ───────────────────────────
        charcoal: '#2C2B2B', // dark principal (cartão escuro)
        graphite: '#4A4948', // dark secundário
        stone:    '#7A7775', // cinza médio
        // ── Accent ───────────────────────────────────
        gold:     '#B8956A', // dourado/tan (linha timbrado)
        // ── Aliases de compatibilidade ───────────────
        espresso: '#2C2B2B',
        bark:     '#4A4948',
        sand:     '#C9B89A',
        taupe:    '#7A7775',
      },
      fontFamily: {
        display: ['"Raleway"', 'sans-serif'],
        body:    ['"DM Sans"', 'sans-serif'],
        serif:   ['"Raleway"', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.25em',
        widest3: '0.35em',
        widest4: '0.45em',
      },
    },
  },
  plugins: [],
} satisfies Config
