export const useSiteSchema = () => {
  const config = useSiteConfig()
  const runtimeConfig = useRuntimeConfig()

  const siteUrl = String(runtimeConfig.public.siteUrl || '')
    .replace(/\/+$/, '')

  if (!siteUrl) return

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${siteUrl}/#organization`,
        name: config.name,
        description: config.description,
        url: siteUrl,
        ...(config.logo
          ? { logo: `${siteUrl}${config.logo}` }
          : {}),
        ...(config.contacts.email
          ? { email: config.contacts.email }
          : {}),
        ...(config.contacts.phone
          ? { telephone: config.contacts.phone }
          : {}),
        ...(config.contacts.address
          ? {
              address: {
                '@type': 'PostalAddress',
                addressLocality: config.contacts.address,
              },
            }
          : {}),
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        name: config.name,
        description: config.description,
        url: siteUrl,
        publisher: {
          '@id': `${siteUrl}/#organization`,
        },
        inLanguage: 'ru-RU',
      },
    ],
  }

  useHead({
    script: [
      {
        type: 'application/ld+json',
        innerHTML: JSON.stringify(schema),
      },
    ],
  })
}