
import type { PageSeo } from '~/types/page'

export const usePageSeo = (seo: PageSeo) => {
  const route = useRoute()
  const runtimeConfig = useRuntimeConfig()
  const { name } = useSiteConfig()

  const siteUrl = String(runtimeConfig.public.siteUrl || '')
    .replace(/\/+$/, '')

  const canonicalUrl = computed(() => {
    if (!siteUrl) return undefined

    const path = route.path === '/'
      ? '/'
      : route.path.replace(/\/+$/, '')

    return `${siteUrl}${path}`
  })

  const ogImageUrl = computed(() => {
    if (!seo.ogImage) return undefined

    if (/^(https?:)?\/\//i.test(seo.ogImage)) {
      return seo.ogImage
    }

    if (!siteUrl) return undefined

    const path = seo.ogImage.replace(/^\/+/, '')

    return `${siteUrl}/${path}`
  })

  useSeoMeta({
    title: seo.title,
    description: seo.description,
    robots: seo.noIndex ? 'noindex, nofollow' : 'index, follow',

    ogTitle: seo.title,
    ogDescription: seo.description,
    ogImage: ogImageUrl,
    ogImageAlt: seo.ogImageAlt,
    ogType: 'website',
    ogUrl: canonicalUrl,
    ogSiteName: name,
    ogLocale: 'ru_RU',

    twitterCard: 'summary_large_image',
    twitterTitle: seo.title,
    twitterDescription: seo.description,
    twitterImage: ogImageUrl,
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
