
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
    '@nuxt/content',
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
  nitro: {
    prerender: {
      routes: [
        '/sitemap.xml',
        '/robots.txt',
      ],
    },
  },
  app: {
    head: {
      htmlAttrs: {
        lang: 'ru',
      },
      title: 'AG - Studio',
      meta: [
        {
          name: 'viewport',
          content: 'width=device-width, initial-scale=1',
        },
      ],
    },
  },
})
