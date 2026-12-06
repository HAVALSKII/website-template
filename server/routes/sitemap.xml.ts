import { pages } from '../../app/config/pages'

export default defineEventHandler((event) => {
  const config = useRuntimeConfig(event)

  const siteUrl = String(config.public.siteUrl || '')
    .replace(/\/+$/, '')

  if (!siteUrl) {
    throw createError({
      statusCode: 500,
      statusMessage: 'NUXT_PUBLIC_SITE_URL is not configured',
    })
  }

  const availablePages = pages.filter(
    (page) => !page.seo.noIndex,
  )

  const escapeXml = (value: string): string => {
    return value
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;')
  }

  const urls = availablePages.map((page) => {
    const path = page.path === '/'
      ? ''
      : `/${page.path.replace(/^\/+|\/+$/g, '')}`

    return `
      <url>
        <loc>${escapeXml(`${siteUrl}${path}`)}</loc>
      </url>
    `
  })

  setResponseHeaders(event, {
    'Content-Type': 'application/xml; charset=utf-8',
    'Cache-Control': 'public, max-age=3600',
  })

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${urls.join('')}
</urlset>`
})
