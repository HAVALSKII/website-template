
export default defineNuxtConfig({
  compatibilityDate: '2026-11-22',

  devtools: {
    enabled: true,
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
