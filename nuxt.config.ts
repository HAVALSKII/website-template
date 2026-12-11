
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

  app: {
    head: {
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg?v=2' },
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico?v=2' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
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
