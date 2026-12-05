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
      rel: 'apple-touch-icon',
      sizes: '180x180',
      href: getPublicAssetUrl('/favicon-180.png'),
    },
  ],
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>