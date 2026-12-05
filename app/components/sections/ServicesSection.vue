
<script setup lang="ts">
import type { ServicesSectionConfig } from '~/types/page'

defineProps<ServicesSectionConfig>()
</script>

<template>
  <section
    :id="id"
    class="services-section"
    :class="`services-section--${variant}`"
  >
    <BaseContainer size="xl">
      <header class="services-section__header">
        <h2 class="services-section__title">
          {{ title }}
        </h2>

        <p
          v-if="description"
          class="services-section__description"
        >
          {{ description }}
        </p>
      </header>

      <div class="services-section__list">
        <article
          v-for="item in items"
          :key="item.id"
          class="services-section__card"
          :class="{
            'services-section__card--with-image': item.image,
          }"
        >
          <img
            v-if="item.image"
            :src="item.image"
            :alt="item.title"
            class="services-section__image"
            loading="lazy"
            decoding="async"
          >

          <div class="services-section__content">
            <h3 class="services-section__card-title">
              {{ item.title }}
            </h3>

            <p class="services-section__card-description">
              {{ item.description }}
            </p>

            <NuxtLink
              v-if="item.href"
              :to="item.href"
              class="services-section__link"
            >
              Подробнее <span aria-hidden="true">→</span>
            </NuxtLink>
          </div>
        </article>
      </div>
    </BaseContainer>
  </section>
</template>

<style lang="scss" scoped>
.services-section {
  width: 100%;
  padding-block: var(--spacing-20);
  background: var(--color-surface);

  &__header {
    max-width: 680px;
    margin-bottom: var(--spacing-10);
  }

  &__title {
    margin-bottom: var(--spacing-4);
    color: var(--color-text);
    font-size: clamp(28px, 4vw, 42px);
    line-height: var(--line-height-tight);
    font-weight: var(--font-weight-bold);
    overflow-wrap: anywhere;
  }

  &__description {
    margin: 0;
    color: var(--color-text-muted);
    font-size: var(--font-size-lg);
    line-height: var(--line-height-relaxed);
  }

  &__list {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: var(--spacing-6);
  }

  &__card {
    min-width: 0;
    overflow: hidden;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-lg);
    background: var(--color-background);
    transition:
      transform var(--transition-base),
      box-shadow var(--transition-base);

    &:hover {
      transform: translateY(-4px);
      box-shadow: var(--shadow-md);
    }
  }

  &__image {
    display: block;
    width: 100%;
    aspect-ratio: 16 / 10;
    object-fit: cover;
  }

  &__content {
    min-width: 0;
    padding: var(--spacing-6);
  }

  &__card-title {
    margin-bottom: var(--spacing-3);
    color: var(--color-text);
    font-size: var(--font-size-xl);
    line-height: var(--line-height-tight);
    font-weight: var(--font-weight-semibold);
    overflow-wrap: anywhere;
  }

  &__card-description {
    margin-bottom: var(--spacing-5);
    color: var(--color-text-muted);
    font-size: var(--font-size-sm);
    line-height: var(--line-height-relaxed);
    overflow-wrap: anywhere;
  }

  &__link {
    display: inline-flex;
    align-items: center;
    gap: var(--spacing-2);
    color: var(--color-primary);
    font-weight: var(--font-weight-semibold);
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }

    &:focus-visible {
      outline: 2px solid var(--color-primary);
      outline-offset: 4px;
      border-radius: 2px;
    }
  }

  &--list {
    .services-section__list {
      grid-template-columns: 1fr;
    }

    .services-section__card--with-image {
      display: grid;
      grid-template-columns: minmax(180px, 280px) minmax(0, 1fr);
    }

    .services-section__image {
      height: 100%;
      aspect-ratio: auto;
    }
  }

  @media (max-width: 900px) {
    &__list {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 600px) {
    padding-block: var(--spacing-12);

    &__header {
      margin-bottom: var(--spacing-8);
    }

    &__list {
      grid-template-columns: 1fr;
      gap: var(--spacing-4);
    }

    &__content {
      padding: var(--spacing-5);
    }

    &--list {
      .services-section__card--with-image {
        grid-template-columns: 1fr;
      }

      .services-section__image {
        width: 100%;
        aspect-ratio: 16 / 10;
      }
    }
  }

  @media (max-width: 480px) {
    padding-block: var(--spacing-10);
  }
}
</style>
