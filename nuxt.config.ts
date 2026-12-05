
export default defineNuxtConfig({
  compatibilityDate: '2026-11-22',

  devtools: {
    enabled: true,
  },
  runtimeConfig: {
    public: {
      siteUrl: '',
    },
  },
  modules: [
    '@pinia/nuxt',
  ],

  components: [
    {
      path: '~/components',
      pathPrefix: false,
    },
  ],

  css: [
    '~/assets/styles/main.scss',
  ],

  typescript: {
    strict: true,
    typeCheck: true,
  },

  app: {
    head: {
      link: [
        {
          rel: 'preconnect',
          href: 'https://fonts.googleapis.com',
        },
        {
          rel: 'preconnect',
          href: 'https://fonts.gstatic.com',
          crossorigin: 'anonymous',
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600;700;800&display=swap',
        },
      ],
      htmlAttrs: {
        lang: 'ru',
      },
      title: 'Website Template',
      meta: [
        {
          name: 'viewport',
          content: 'width=device-width, initial-scale=1',
        },
      ],
    },
  },
})
