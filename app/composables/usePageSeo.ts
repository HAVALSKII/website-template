
import type { PageSeo } from '~/types/page'

export const usePageSeo = (seo: PageSeo) => {
  const route = useRoute()
  const runtimeConfig = useRuntimeConfig()

  const siteUrl = String(runtimeConfig.public.siteUrl || '')
    .replace(/\/+$/, '')

  const canonicalUrl = computed(() => {
    if (!siteUrl) return undefined

    const path = route.path === '/'
      ? '/'
      : route.path.replace(/\/+$/, '')

    return `${siteUrl}${path}`
  })

  useSeoMeta({
    title: seo.title,
    description: seo.description,
    robots: seo.noIndex ? 'noindex, nofollow' : 'index, follow',

    ogTitle: seo.title,
    ogDescription: seo.description,
    ogImage: seo.ogImage,
    ogType: 'website',
    ogUrl: canonicalUrl,

    twitterCard: 'summary_large_image',
    twitterTitle: seo.title,
    twitterDescription: seo.description,
    twitterImage: seo.ogImage,
  })

  useHead({
    link: computed(() => {
      if (!canonicalUrl.value) return []

      return [
        {
          rel: 'canonical',
          href: canonicalUrl.value,
        },
      ]
    }),
  })
}
