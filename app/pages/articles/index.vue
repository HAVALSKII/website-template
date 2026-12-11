
<script setup lang="ts">
const { articles, pending } = await useArticles()

usePageSeo({
  title: 'Статьи',
  description: 'Полезные статьи о веб-разработке, дизайне и маркетинге.',
}, 'CollectionPage')
</script>

<template>
  <main class="articles-page">
    <BaseContainer size="xl">
      <header class="articles-page__header">
        <h1 class="articles-page__title">Статьи</h1>
        <p class="articles-page__description">
          Полезные материалы о веб-разработке, дизайне и маркетинге.
        </p>
      </header>

      <div v-if="pending" class="articles-page__loading">
        Загрузка статей...
      </div>

      <div v-else-if="!articles.length" class="articles-page__empty">
        Статей пока нет.
      </div>

      <div v-else class="articles-page__list">
        <ArticleCard
            v-for="article in articles"
            :key="article.id"
            :article="article"
        />
        </div>
    </BaseContainer>
  </main>
</template>

<style lang="scss" scoped>
.articles-page {
  padding-block: 48px 80px;

  &__header {
    margin-bottom: 36px;
  }

  &__title {
    margin-bottom: 12px;
  }

  &__description {
    color: var(--color-text-secondary);
  }

  &__list {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 24px;
  }


  &__loading,
  &__empty {
    padding-block: 32px;
  }

  @media (max-width: 768px) {
    &__list {
      grid-template-columns: 1fr;
    }
  }
}
</style>
