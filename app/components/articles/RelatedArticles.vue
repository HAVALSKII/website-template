
<script setup lang="ts">
import type { ArticlePreview } from '~/types/article'

defineProps<{
  articles: ArticlePreview[]
}>()
</script>

<template>
  <section
    v-if="articles.length"
    class="related-articles"
  >
    <h2 class="related-articles__title">
      Похожие статьи
    </h2>

    <div class="related-articles__list">
      <ArticleCard
        v-for="article in articles"
        :key="article.id"
        :article="article"
      />
    </div>
  </section>
</template>

<style lang="scss" scoped>
.related-articles {
  margin-top: 64px;

  &__title {
    margin-bottom: 24px;
    font-size: 28px;
  }

  &__list {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 24px;
  }

  @media (max-width: 768px) {
    &__list {
      grid-template-columns: 1fr;
    }
  }
}
</style>
