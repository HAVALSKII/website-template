
<script setup lang="ts">
interface TocLink {
  id: string
  depth: number
  text: string
}

defineProps<{
  links: TocLink[]
}>()
</script>

<template>
  <nav
    v-if="links.length >= 2"
    class="article-toc"
    aria-label="Содержание статьи"
  >
    <h2 class="article-toc__title">
      Содержание
    </h2>

    <ul class="article-toc__list">
      <li
        v-for="link in links"
        :key="link.id"
        class="article-toc__item"
      >
        <a
          :href="`#${link.id}`"
          class="article-toc__link"
        >
          {{ link.text }}
        </a>
      </li>
    </ul>
  </nav>
</template>

<style lang="scss" scoped>
.article-toc {
  margin-bottom: 40px;
  padding: 24px;
  border: 1px solid var(--color-border);
  border-radius: 12px;
  background: var(--color-background);

  &__title {
    margin-bottom: 16px;
    font-size: 20px;
  }

  &__list {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  &__link {
    color: var(--color-text-secondary);
    text-decoration: none;
    line-height: 1.5;
    transition: color 0.2s ease;

    &:hover {
      color: var(--color-primary);
    }
  }

  @media (max-width: 768px) {
    padding: 18px;
  }
}
</style>
