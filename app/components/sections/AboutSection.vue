
<script setup lang="ts">
import type { AboutSectionConfig } from '~/types/page'

const props = withDefaults(defineProps<AboutSectionConfig>(), {
  variant: 'default',
})

const getPublicAssetUrl = usePublicAssetUrl()

const imageUrl = computed(() => getPublicAssetUrl(props.image))
</script>

<template>
  <section
    :id="id"
    class="about-section"
    :class="`about-section--${variant}`"
  >
    <BaseContainer size="xl">
      <div
        class="about-section__inner"
        :class="{ 'about-section__inner--without-image': !image }"
      >
        <div class="about-section__content">
          <span class="about-section__eyebrow">
            О нашей работе
          </span>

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
            :src="imageUrl"
            :alt="title"
            class="about-section__image"
            loading="lazy"
            decoding="async"
          >

          <div class="about-section__decoration" />
        </div>
      </div>
    </BaseContainer>
  </section>
</template>

<style lang="scss" scoped>
.about-section {
  width: 100%;
  padding-block: clamp(72px, 8vw, 112px);
  background: var(--color-surface);

  &__inner {
    display: grid;
    grid-template-columns: minmax(0, 0.9fr) minmax(0, 1fr);
    align-items: center;
    gap: clamp(48px, 7vw, 96px);

    &--without-image {
      grid-template-columns: minmax(0, 850px);
    }
  }

  &__content {
    min-width: 0;
    overflow-wrap: anywhere;
  }

  &__eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 24px;
    color: var(--color-primary);
    font-size: 12px;
    font-weight: 600;
    line-height: 1;
    letter-spacing: 0.06em;
    text-transform: uppercase;

    &::before {
      width: 22px;
      height: 2px;
      flex: 0 0 22px;
      background: var(--color-primary);
      content: '';
    }
  }

  &__title {
    margin: 0 0 24px;
    color: var(--color-secondary);
    font-size: clamp(32px, 4vw, 48px);
    font-weight: 700;
    line-height: 1.12;
    letter-spacing: -0.045em;
    overflow-wrap: anywhere;
  }

  &__description {
    max-width: 560px;
    margin: 0;
    color: var(--color-text-muted);
    font-size: 16px;
    line-height: 1.8;
    white-space: pre-line;
  }

  &__media {
    position: relative;
    min-width: 0;
    aspect-ratio: 4 / 3;
    border-radius: var(--radius-xl);
    background: var(--color-surface-secondary);
  }

  &__image {
    position: relative;
    z-index: 1;
    display: block;
    width: 100%;
    height: 100%;
    border-radius: inherit;
    object-fit: cover;
  }

  &__decoration {
    position: absolute;
    z-index: 0;
    right: -18px;
    bottom: -18px;
    width: 42%;
    height: 42%;
    border-radius: var(--radius-xl);
    background: var(--color-primary);
    opacity: 0.12;
  }

  // Reverse variant
  &--reverse {
    .about-section__inner {
      direction: rtl;
    }

    .about-section__content,
    .about-section__media {
      direction: ltr;
    }
  }

  @media (max-width: 768px) {
    padding-block: 64px;

    &__inner,
    &__inner--without-image {
      grid-template-columns: 1fr;
      gap: 36px;
    }

    &__title {
      margin-bottom: 18px;
    }

    &__description {
      font-size: 15px;
      line-height: 1.75;
    }

    &__media {
      width: 100%;
      aspect-ratio: 4 / 3;
    }

    &__decoration {
      right: -8px;
      bottom: -8px;
    }

    &--reverse {
      .about-section__inner {
        direction: ltr;
      }
    }
  }

  @media (max-width: 480px) {
    padding-block: 48px;

    &__inner {
      gap: 28px;
    }

    &__eyebrow {
      margin-bottom: 18px;
    }

    &__title {
      font-size: 32px;
    }
  }
}

@media (prefers-reduced-motion: reduce) {
  .about-section__image {
    transition: none;
  }
}
</style>
