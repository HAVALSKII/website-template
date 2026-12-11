
<script setup lang="ts">
import type { ArticlesSectionConfig } from '~/types/page'

const props = withDefaults(
  defineProps<ArticlesSectionConfig>(),
  {
    limit: 3,
    showAllLink: true,
  },
)

const { articles, pending } = await useArticles(props.limit)
</script>

<template>
  <section
    :id="id"
    class="articles-section"
  >
    <BaseContainer size="xl">
      <div class="articles-section__header">
        <div class="articles-section__heading">
          <h2 class="articles-section__title">
            {{ title }}
          </h2>

          <p
            v-if="description"
            class="articles-section__description"
          >
            {{ description }}
          </p>
        </div>

        <NuxtLink
          v-if="showAllLink"
          to="/articles"
          class="articles-section__link"
        >
          Все статьи
          <span aria-hidden="true">→</span>
        </NuxtLink>
      </div>

      <div
        v-if="pending"
        class="articles-section__loading"
      >
        Загружаем статьи...
      </div>

      <div
        v-else-if="articles.length"
        class="articles-section__grid"
      >
        <ArticleCard
          v-for="article in articles"
          :key="article.id"
          :article="article"
        />
      </div>

      <p
        v-else
        class="articles-section__empty"
      >
        Статьи скоро появятся.
      </p>
    </BaseContainer>
  </section>
</template>

<style lang="scss" scoped>
.articles-section {
  padding-block: 80px;

  &__header {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 24px;
    margin-bottom: 32px;
  }

  &__heading {
    max-width: 650px;
  }

  &__title {
    margin-bottom: 12px;
  }

  &__description {
    color: var(--color-text-secondary);
    line-height: 1.6;
  }

  &__link {
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    gap: 8px;
    color: var(--color-primary);
    text-decoration: none;
    transition: opacity 0.2s ease;

    &:hover {
      opacity: 0.75;
    }
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 24px;
  }

  &__loading,
  &__empty {
    padding-block: 32px;
    color: var(--color-text-secondary);
  }

  @media (max-width: 768px) {
    padding-block: 48px;

    &__header {
      align-items: flex-start;
      flex-direction: column;
      gap: 16px;
    }

    &__grid {
      grid-template-columns: 1fr;
    }
  }
}
</style>
