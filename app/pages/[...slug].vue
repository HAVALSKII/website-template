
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

const breadcrumbs = computed(() => usePageBreadcrumbs(route.path))

usePageSeo(page.seo)
</script>

<template>
  <div class="dynamic-page">
    <div class="dynamic-page__breadcrumbs">
      <BaseContainer size="xl">
        <BaseBreadcrumbs :items="breadcrumbs" />
      </BaseContainer>
    </div>

    <PageRenderer :sections="page.sections" />
  </div>
</template>

<style lang="scss" scoped>
.dynamic-page {
  &__breadcrumbs {
    padding-block: 20px;
    background: var(--color-background);
  }
}
</style>
