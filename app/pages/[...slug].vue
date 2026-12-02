
<script setup lang="ts">
import PageRenderer from '~/components/page-builder/PageRenderer.vue'

const route = useRoute()
const page = usePageConfig(route.path)

if (!page) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Страница не найдена',
  })
}

usePageSeo(page.seo)
</script>

<template>
  <PageRenderer :sections="page.sections" />
</template>

