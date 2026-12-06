
<script setup lang="ts">
import type { ServicesSectionConfig } from '~/types/page'

defineProps<ServicesSectionConfig>()

const getPublicAssetUrl = usePublicAssetUrl()
</script>

<template>
  <section
    :id="id"
    class="services-section"
    :class="`services-section--${variant}`"
  >
    <BaseContainer size="xl">
      <header class="services-section__header">
        <div class="services-section__heading">
          <span class="services-section__eyebrow">
            Наши возможности
          </span>

          <h2 class="services-section__title">
            {{ title }}
          </h2>
        </div>

        <p
          v-if="description"
          class="services-section__description"
        >
          {{ description }}
        </p>
      </header>

      <div class="services-section__list">
        <article
          v-for="(item, index) in items"
          :key="item.id"
          class="services-section__card"
          :class="{
            'services-section__card--with-image': item.image,
          }"
        >
          <div
            v-if="item.image"
            class="services-section__media"
          >
            <img
              v-if="item.image"
              :src="getPublicAssetUrl(item.image)"
              :alt="item.title"
              class="services-section__image"
              loading="lazy"
              decoding="async"
            >

            <span class="services-section__number">
              {{ String(index + 1).padStart(2, '0') }}
            </span>
          </div>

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
              <span>Подробнее</span>

              <span
                class="services-section__link-icon"
                aria-hidden="true"
              >
                ↗
              </span>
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
  padding-block: clamp(72px, 8vw, 112px);
  background: var(--color-background);

  &__header {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 48px;
    margin-bottom: 48px;
  }

  &__heading {
    max-width: 650px;
  }

  &__eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 20px;
    color: var(--color-primary);
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.06em;
    line-height: 1;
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
    margin: 0;
    color: var(--color-secondary);
    font-size: clamp(32px, 4vw, 48px);
    font-weight: 700;
    line-height: 1.12;
    letter-spacing: -0.045em;
    overflow-wrap: anywhere;
  }

  &__description {
    max-width: 390px;
    margin: 0 0 4px;
    color: var(--color-text-muted);
    font-size: 16px;
    line-height: 1.7;
  }

  &__list {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 24px;
  }

  &__card {
    display: flex;
    flex-direction: column;
    min-width: 0;
    overflow: hidden;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-lg);
    background: var(--color-surface);
    transition:
      border-color var(--transition-base),
      transform var(--transition-base),
      box-shadow var(--transition-base);

    &:hover {
      transform: translateY(-5px);
      border-color: rgb(49 92 232 / 25%);
      box-shadow: var(--shadow-md);

      .services-section__image {
        transform: scale(1.035);
      }

      .services-section__link-icon {
        transform: translate(2px, -2px);
        background: var(--color-primary);
        color: #fff;
      }
    }
  }

  &__media {
    position: relative;
    aspect-ratio: 16 / 10;
    overflow: hidden;
    background: var(--color-surface-secondary);
  }

  &__image {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 450ms ease;
  }

  &__number {
    position: absolute;
    top: 16px;
    left: 16px;
    display: inline-flex;
    min-width: 38px;
    height: 30px;
    align-items: center;
    justify-content: center;
    padding-inline: 8px;
    border: 1px solid rgb(255 255 255 / 18%);
    border-radius: 8px;
    background: rgb(20 25 32 / 78%);
    color: #fff;
    font-size: 11px;
    font-weight: 700;
    backdrop-filter: blur(8px);
  }

  &__content {
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 210px;
    flex-direction: column;
    align-items: flex-start;
    padding: 26px;
  }

  &__card-title {
    margin: 0 0 12px;
    color: var(--color-secondary);
    font-size: 20px;
    font-weight: 600;
    line-height: 1.3;
    letter-spacing: -0.025em;
    overflow-wrap: anywhere;
  }

  &__card-description {
    margin: 0 0 24px;
    color: var(--color-text-muted);
    font-size: 14px;
    line-height: 1.7;
    overflow-wrap: anywhere;
  }

  &__link {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    margin-top: auto;
    color: var(--color-primary);
    font-size: 14px;
    font-weight: 600;
    text-decoration: none;

    &:hover {
      color: var(--color-primary-hover);
    }

    &:focus-visible {
      outline: 2px solid var(--color-primary);
      outline-offset: 5px;
      border-radius: 4px;
    }
  }

  &__link-icon {
    display: inline-flex;
    width: 30px;
    height: 30px;
    align-items: center;
    justify-content: center;
    border: 1px solid var(--color-border);
    border-radius: 9px;
    background: var(--color-background);
    color: var(--color-secondary);
    font-size: 16px;
    transition:
      transform var(--transition-base),
      background var(--transition-base),
      color var(--transition-base);
  }

  // List variant
  &--list {
    .services-section__list {
      grid-template-columns: 1fr;
      gap: 18px;
    }

    .services-section__card--with-image {
      display: grid;
      grid-template-columns: minmax(220px, 300px) minmax(0, 1fr);
    }

    .services-section__media {
      min-height: 220px;
      aspect-ratio: auto;
    }

    .services-section__content {
      min-height: 0;
      justify-content: center;
      padding: 32px;
    }

    .services-section__number {
      top: auto;
      bottom: 14px;
    }
  }

  @media (max-width: 900px) {
    &__list {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    &__header {
      gap: 32px;
    }

    &__description {
      max-width: 300px;
    }

    &--list {
      .services-section__card--with-image {
        grid-template-columns: minmax(180px, 240px) minmax(0, 1fr);
      }
    }
  }

  @media (max-width: 600px) {
    padding-block: 64px;

    &__header {
      display: block;
      margin-bottom: 32px;
    }

    &__description {
      max-width: 100%;
      margin-top: 16px;
      font-size: 15px;
    }

    &__list {
      grid-template-columns: 1fr;
      gap: 18px;
    }

    &__content {
      min-height: 190px;
      padding: 22px;
    }

    &--list {
      .services-section__card--with-image {
        grid-template-columns: 1fr;
      }

      .services-section__media {
        min-height: 0;
        aspect-ratio: 16 / 10;
      }

      .services-section__content {
        min-height: 190px;
        padding: 22px;
      }
    }
  }
}

@media (prefers-reduced-motion: reduce) {
  .services-section__card,
  .services-section__image,
  .services-section__link-icon {
    transition: none;
  }
}
</style>
