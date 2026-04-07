// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  modules: ['@nuxtjs/tailwindcss', '@nuxtjs/google-fonts'],
  googleFonts: {
    families: {
      'Raleway': [100, 200, 300, 400, 500, 600, 700, 800],
      'DM+Sans': [300, 400, 500],
    },
    display: 'swap',
  },
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      title: 'Pair Interior Design — Vanessa Carvalho',
      meta: [
        { name: 'description', content: 'Design de interiores personalizado que une funcionalidade e estética. Projetos residenciais e comerciais por Vanessa Carvalho.' },
        { name: 'theme-color', content: '#F2EDE5' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      ],
    },
  },
})