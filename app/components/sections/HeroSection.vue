
<script setup lang="ts">
import type { HeroSectionConfig } from '~/types/page'

const props = defineProps<HeroSectionConfig>()

const getPublicAssetUrl = usePublicAssetUrl()

const imageUrl = computed(() => getPublicAssetUrl(props.image))
</script>

<template>
  <section
    :id="id"
    class="hero-section"
    :class="`hero-section--${variant}`"
  >
    <BaseContainer>
      <div class="hero-section__inner">
        <div class="hero-section__content">
          <span class="hero-section__eyebrow">
            {{ variant === 'fullscreen' ? 'Ваш проект начинается здесь' : 'Решения для вашего бизнеса' }}
          </span>

          <h1 class="hero-section__title">
            {{ title }}
          </h1>

          <p
            v-if="description"
            class="hero-section__description"
          >
            {{ description }}
          </p>

          <div
            v-if="button"
            class="hero-section__actions"
          >
            <NuxtLink
              :to="button.href"
              class="hero-section__button"
            >
              {{ button.label }}
              <span aria-hidden="true">↗</span>
            </NuxtLink>
          </div>
        </div>

        <div
          v-if="image"
          class="hero-section__media"
        >
          <img
            :src="imageUrl"
            :alt="title"
            class="hero-section__image"
            loading="eager"
            fetchpriority="high"
            decoding="async"
          >
          <div class="hero-section__media-decoration" />
        </div>
      </div>
    </BaseContainer>
  </section>
</template>

<style lang="scss" scoped>
.hero-section {
  position: relative;
  padding: clamp(72px, 9vw, 128px) 0;
  overflow: hidden;
  background: var(--color-background);

  &__inner {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 0.9fr);
    align-items: center;
    gap: clamp(40px, 7vw, 96px);
  }

  &__content {
    position: relative;
    z-index: 1;
    max-width: 620px;
  }

  &__eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 30px;
    color: var(--color-primary);
    font-size: 13px;
    font-weight: 600;
    line-height: 1;
    letter-spacing: 0.045em;
    text-transform: uppercase;

    &::before {
      display: block;
      flex: 0 0 24px;
      width: 24px;
      height: 2px;
      margin-top: 0;
      background: var(--color-primary);
      content: '';
      transform: translateY(0);
    }
  }
  &__title {
    max-width: 720px;
    margin: 0;
    color: var(--color-secondary);
    font-size: clamp(40px, 5vw, 64px);
    font-weight: 700;
    line-height: 1.1;
    letter-spacing: -0.045em;
    overflow-wrap: anywhere;
  }

  &__description {
    max-width: 520px;
    margin: 26px 0 0;
    color: var(--color-text-muted);
    font-size: clamp(16px, 1.4vw, 18px);
    font-weight: 400;
    line-height: 1.65;
  }

  &__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    margin-top: 36px;
  }

  &__button {
    display: inline-flex;
    min-height: 56px;
    align-items: center;
    justify-content: center;
    gap: 22px;
    padding: 0 12px 0 24px;
    border: 1px solid var(--color-primary);
    border-radius: 14px;
    background: var(--color-primary);
    color: #fff;
    font-size: 15px;
    font-weight: 600;
    text-decoration: none;
    transition:
      background var(--transition-base),
      border-color var(--transition-base),
      transform var(--transition-base);

    span {
      display: inline-flex;
      width: 32px;
      height: 32px;
      align-items: center;
      justify-content: center;
      border-radius: 10px;
      background: rgb(255 255 255 / 16%);
      font-size: 18px;
      transition: transform var(--transition-base);
    }

    &:hover {
      transform: translateY(-2px);
      border-color: var(--color-primary-hover);
      background: var(--color-primary-hover);

      span {
        transform: translate(2px, -2px);
      }
    }

    &:focus-visible {
      outline: 3px solid var(--color-primary);
      outline-offset: 4px;
    }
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

  &__media-decoration {
    position: absolute;
    z-index: 0;
    right: -18px;
    bottom: -18px;
    width: 45%;
    height: 45%;
    border-radius: var(--radius-xl);
    background: var(--color-primary);
    opacity: 0.12;
  }

  // Centered
  &--centered {
    text-align: center;

    .hero-section__inner {
      grid-template-columns: 1fr;
      justify-items: center;
      gap: 48px;
    }

    .hero-section__content {
      max-width: 850px;
    }

    .hero-section__title,
    .hero-section__description {
      margin-right: auto;
      margin-left: auto;
    }

    .hero-section__actions {
      justify-content: center;
    }

    .hero-section__media {
      width: 100%;
      max-width: 900px;
    }

    .hero-section__eyebrow {
      justify-content: center;
    }
  }

  // Fullscreen
  &--fullscreen {
    min-height: min(760px, calc(100svh - var(--header-height)));
    display: flex;
    align-items: center;
    background: var(--color-secondary);

    .hero-section__inner {
      width: 100%;
      grid-template-columns: minmax(0, 1fr) minmax(0, 0.85fr);
    }

    .hero-section__title {
      color: #fff;
    }

    .hero-section__description {
      color: rgb(255 255 255 / 72%);
    }

    .hero-section__media {
      min-height: 360px;
    }

    .hero-section__media-decoration {
      background: var(--color-primary);
      opacity: 0.35;
    }
  }
}

@media (max-width: 768px) {
  .hero-section {
    padding: 72px 0;

    &__inner {
      grid-template-columns: 1fr;
      gap: 40px;
    }

    &__content {
      max-width: 100%;
    }

    &__eyebrow {
      margin-bottom: 20px;
      font-size: 11px;
    }

    &__description {
      margin-top: 20px;
    }

    &__media {
      width: 100%;
      aspect-ratio: 4 / 3;
    }

    &--fullscreen {
      min-height: auto;

      .hero-section__inner {
        grid-template-columns: 1fr;
      }

      .hero-section__media {
        min-height: 0;
      }
    }

    &--centered {
      .hero-section__inner {
        gap: 36px;
      }
    }
  }
}

@media (max-width: 480px) {
  .hero-section {
    padding: 56px 0;

    &__title {
      font-size: clamp(34px, 10vw, 44px);
      letter-spacing: -0.045em;
    }

    &__description {
      font-size: 16px;
    }

    &__actions {
      margin-top: 28px;
    }

    &__button {
      width: 100%;
      min-height: 54px;
    }

    &__media-decoration {
      right: -8px;
      bottom: -8px;
    }
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero-section__button,
  .hero-section__button span {
    transition: none;
  }
}
</style>
