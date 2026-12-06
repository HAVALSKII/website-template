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

  setResponseHeaders(event, {
    'Content-Type': 'text/plain; charset=utf-8',
    'Cache-Control': 'public, max-age=3600',
  })

  return `User-Agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`
})
