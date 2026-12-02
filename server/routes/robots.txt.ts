export default defineEventHandler((event) => {
  const config = useRuntimeConfig(event)

  const siteUrl = String(config.public.siteUrl || '')
    .replace(/\/+$/, '') || getRequestURL(event).origin

  const robots = [
    'User-agent: *',
    'Allow: /',
    'Disallow: /api/',
    'Disallow: /_nuxt/',
    '',
    `Sitemap: ${siteUrl}/sitemap.xml`,
  ]

  setResponseHeader(event, 'Content-Type', 'text/plain; charset=utf-8')

  return robots.join('\n')
})