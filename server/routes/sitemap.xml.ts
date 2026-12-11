import { queryCollection } from '@nuxt/content/server'
import { pages } from '../../app/config/pages'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event)

  const siteUrl = String(config.public.siteUrl || '')
    .replace(/\/+$/, '')

  if (!siteUrl) {
    throw createError({
      statusCode: 500,
      statusMessage: 'NUXT_PUBLIC_SITE_URL is not configured',
    })
  }

  // Обычные страницы из Page Builder.
  const availablePages = pages.filter(
    (page) => !page.seo.noIndex,
  )

  const staticUrls = [
    ...availablePages.map((page) => ({
      path: page.path === '/'
        ? '/'
        : `/${page.path.replace(/^\/+|\/+$/g, '')}`,
      lastmod: undefined as string | undefined,
    })),

    {
      path: '/articles',
      lastmod: undefined as string | undefined,
    },
  ]

  // Опубликованные статьи из Nuxt Content.
  const articles = await queryCollection(event, 'articles')
    .where('draft', '=', false)
    .select('path', 'publishedAt', 'updatedAt')
    .all()

  const articleUrls = articles
    .filter((article) => article.path.startsWith('/articles/'))
    .map((article) => {
      const date = article.updatedAt || article.publishedAt
      const parsedDate = date ? new Date(date) : null

      return {
        path: article.path,
        lastmod: parsedDate && !Number.isNaN(parsedDate.getTime())
          ? parsedDate.toISOString()
          : undefined,
      }
    })

  // Удаляем возможные дубликаты URL.
  const uniqueUrls = new Map(
    [...staticUrls, ...articleUrls].map((item) => [
      item.path,
      item,
    ]),
  )

  const escapeXml = (value: string): string => {
    return value
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;')
  }

  const urls = [...uniqueUrls.values()].map((item) => {
    const lastmod = item.lastmod
      ? `<lastmod>${escapeXml(item.lastmod)}</lastmod>`
      : ''

    return `
      <url>
        <loc>${escapeXml(`${siteUrl}${item.path}`)}</loc>
        ${lastmod}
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
