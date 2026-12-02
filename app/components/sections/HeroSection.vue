
<script setup lang="ts">
import type { HeroSectionConfig } from '~/types/page'

withDefaults(defineProps<HeroSectionConfig>(), {
  variant: 'split',
})
</script>

<template>
  <section
    class="hero-section"
    :class="`hero-section--${variant}`"
  >
    <BaseContainer size="xl">
      <div class="hero-section__inner">
        <div class="hero-section__content">
          <h1 class="hero-section__title">
            {{ title }}
          </h1>

          <p v-if="description" class="hero-section__description">
            {{ description }}
          </p>

          <NuxtLink
            v-if="button"
            :to="button.href"
            class="hero-section__button"
          >
            {{ button.label }}
          </NuxtLink>
        </div>

        <div v-if="image" class="hero-section__media">
          <img
            :src="image"
            :alt="title"
            class="hero-section__image"
            fetchpriority="high"
          >
        </div>
      </div>
    </BaseContainer>
  </section>
</template>

<style lang="scss" scoped>
.hero-section {
  width: 100%;
  padding-block: var(--spacing-20);

  &__inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--spacing-12);
  }

  &__content,
  &__media {
    flex: 1;
    min-width: 0;
  }

  &__title {
    margin-bottom: var(--spacing-6);
    color: var(--color-text);
    font-size: clamp(32px, 5vw, 56px);
    line-height: var(--line-height-tight);
    font-weight: var(--font-weight-bold);
  }

  &__description {
    max-width: 560px;
    margin-bottom: var(--spacing-8);
    color: var(--color-text-muted);
    font-size: var(--font-size-lg);
    line-height: var(--line-height-relaxed);
  }

  &__button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 48px;
    padding: 12px 28px;
    border-radius: var(--radius-md);
    background: var(--color-primary);
    color: #fff;
    font-weight: var(--font-weight-semibold);
    text-decoration: none;
    transition: background var(--transition-base);

    &:hover {
      background: var(--color-primary-hover);
    }
  }

  &__image {
    display: block;
    width: 100%;
    max-height: 520px;
    object-fit: cover;
    border-radius: var(--radius-lg);
  }

  &--centered {
    text-align: center;

    .hero-section__inner {
      flex-direction: column;
    }

    .hero-section__description {
      margin-inline: auto;
    }
  }

  &--fullscreen {
    min-height: 650px;
    display: flex;
    align-items: center;
    background: var(--color-surface);
  }

  @media (max-width: 768px) {
    padding-block: var(--spacing-12);

    &__inner {
      flex-direction: column;
      align-items: stretch;
      gap: var(--spacing-8);
    }

    &__title {
      font-size: clamp(30px, 8vw, 42px);
    }

    &__description {
      font-size: var(--font-size-base);
    }

    &--fullscreen {
      min-height: auto;
    }
  }
}
</style>
