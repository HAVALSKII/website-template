<script setup lang="ts">
useSiteSchema()

const getPublicAssetUrl = usePublicAssetUrl()

useHead({
  link: [
    {
      rel: 'icon',
      type: 'image/svg+xml',
      href: getPublicAssetUrl('/favicon.svg'),
    },
    {
      rel: 'icon',
      type: 'image/x-icon',
      href: getPublicAssetUrl('/favicon.ico'),
    },
    {
      rel: 'icon',
      type: 'image/png',
      sizes: '32x32',
      href: getPublicAssetUrl('/favicon-32x32.png'),
    },
    {
      rel: 'apple-touch-icon',
      sizes: '180x180',
      href: getPublicAssetUrl('/apple-touch-icon.png'),
    },
  ],
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>