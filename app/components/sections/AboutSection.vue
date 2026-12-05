
<script setup lang="ts">
import type { AboutSectionConfig } from '~/types/page'

withDefaults(defineProps<AboutSectionConfig>(), {
  variant: 'default',
})
</script>

<template>
  <section
    :id="id"
    class="about-section"
    :class="`about-section--${variant}`"
  >
    <BaseContainer size="xl">
      <div class="about-section__inner">
        <div class="about-section__content">
          <h2 class="about-section__title">
            {{ title }}
          </h2>

          <p class="about-section__description">
            {{ description }}
          </p>
        </div>

        <div
          v-if="image"
          class="about-section__media"
        >
          <img
            :src="image"
            :alt="title"
            class="about-section__image"
            loading="lazy"
            decoding="async"
          >
        </div>
      </div>
    </BaseContainer>
  </section>
</template>

<style lang="scss" scoped>
.about-section {
  width: 100%;
  padding-block: var(--spacing-20);

  &__inner {
    display: flex;
    align-items: center;
    gap: var(--spacing-12);
  }

  &__content,
  &__media {
    flex: 1 1 0;
    min-width: 0;
  }

  &__content {
    overflow-wrap: anywhere;
  }

  &__title {
    margin-bottom: var(--spacing-6);
    color: var(--color-text);
    font-size: clamp(28px, 4vw, 42px);
    line-height: var(--line-height-tight);
    font-weight: var(--font-weight-bold);
  }

  &__description {
    margin: 0;
    color: var(--color-text-muted);
    font-size: var(--font-size-lg);
    line-height: var(--line-height-relaxed);
    white-space: pre-line;
  }

  &__media {
    aspect-ratio: 4 / 3;
    max-height: 480px;
    overflow: hidden;
    border-radius: var(--radius-lg);
  }

  &__image {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  &--reverse &__inner {
    flex-direction: row-reverse;
  }

  @media (max-width: 768px) {
    padding-block: var(--spacing-12);

    &__inner,
    &--reverse &__inner {
      flex-direction: column;
      align-items: stretch;
      gap: var(--spacing-8);
    }

    &__content {
      width: 100%;
    }

    &__media {
      flex: none;
      width: 100%;
      aspect-ratio: 4 / 3;
      max-height: 400px;
    }

    &__title {
      margin-bottom: var(--spacing-4);
    }

    &__description {
      font-size: var(--font-size-base);
    }
  }

  @media (max-width: 480px) {
    padding-block: var(--spacing-10);

    &__inner {
      gap: var(--spacing-6);
    }
  }
}
</style>
