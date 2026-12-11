
<script setup lang="ts">
import type { ArticlePreview } from '~/types/article'

const props = defineProps<{
  article: ArticlePreview
}>()

const publicAssetUrl = usePublicAssetUrl()

const coverSrc = computed(() => {
  return publicAssetUrl(props.article.cover.src)
})

const formatDate = (date: string) => {
  return new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(date))
}
</script>

<template>
  <NuxtLink
    :to="`/articles/${article.slug}`"
    class="article-card"
  >
    <div class="article-card__cover">
      <img
        :src="coverSrc"
        :alt="article.cover.alt"
        loading="lazy"
      >
    </div>

    <div class="article-card__content">
      <span class="article-card__category">
        {{ article.category.title }}
      </span>

      <h2 class="article-card__title">
        {{ article.title }}
      </h2>

      <p class="article-card__description">
        {{ article.description }}
      </p>

      <div class="article-card__meta">
        <time :datetime="article.publishedAt">
          {{ formatDate(article.publishedAt) }}
        </time>

        <span>{{ article.readingTimeMinutes }} мин. чтения</span>
      </div>
    </div>
  </NuxtLink>
</template>

<style lang="scss" scoped>
.article-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  color: inherit;
  text-decoration: none;
  border: 1px solid var(--color-border);
  border-radius: 12px;
  transition: transform 0.2s ease;

  &:hover {
    transform: translateY(-4px);
  }

  &__cover {
    aspect-ratio: 16 / 9;
    overflow: hidden;
    background: var(--color-background);

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  &__content {
    display: flex;
    flex: 1;
    flex-direction: column;
    padding: 20px;
  }

  &__category {
    margin-bottom: 12px;
    color: var(--color-primary);
    font-size: 13px;
  }

  &__title {
    margin-bottom: 10px;
    font-size: 20px;
    line-height: 1.35;
  }

  &__description {
    margin-bottom: 20px;
    color: var(--color-text-secondary);
    font-size: 14px;
    line-height: 1.6;
  }

  &__meta {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    margin-top: auto;
    color: var(--color-text-secondary);
    font-size: 12px;
  }
}
</style>
