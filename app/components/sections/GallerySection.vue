
<script setup lang="ts">
import { ref } from 'vue'
import type { GallerySectionConfig } from '~/types/page'

const props = defineProps<GallerySectionConfig>()

const getPublicAssetUrl = usePublicAssetUrl()

const isLightboxOpen = ref(false)
const activeImage = ref('')

const openImage = (image: string) => {
  activeImage.value = getPublicAssetUrl(image)
  isLightboxOpen.value = true
}
</script>

<template>
  <section :id="id" class="gallery-section">
    <div class="gallery-section__container">
      <div class="gallery-section__header">
        <div>
          <h2 class="gallery-section__title">
            {{ title }}
          </h2>

          <p v-if="description" class="gallery-section__description">
            {{ description }}
          </p>
        </div>
      </div>

      <BaseCarousel :show-controls="items.length > 3" :gap="20">
        <article
          v-for="item in items"
          :key="item.id"
          class="gallery-section__item"
        >
          <button
            type="button"
            class="gallery-section__image-button"
            :aria-label="`Открыть изображение: ${item.alt}`"
            @click="openImage(item.image)"
          >
            <img
              class="gallery-section__image"
              :src="getPublicAssetUrl(item.image)"
              :alt="item.alt"
              loading="lazy"
              decoding="async"
            />

            <span class="gallery-section__zoom" aria-hidden="true">
              +
            </span>
          </button>

          <p v-if="item.caption" class="gallery-section__caption">
            {{ item.caption }}
          </p>
        </article>
      </BaseCarousel>
    </div>

    <BaseLightbox
      v-model="isLightboxOpen"
      :src="activeImage"
      alt="Увеличенное изображение из галереи"
    />
  </section>
</template>

<style lang="scss" scoped>
.gallery-section {
  padding: 100px 0;
  background: var(--color-surface);

  &__container {
    width: 100%;
    max-width: 1240px;
    margin: 0 auto;
    padding: 0 24px;
  }

  &__header {
    display: flex;
    justify-content: space-between;
    margin-bottom: 36px;
  }

  &__title {
    margin: 0;
    color: var(--color-text);
    font-size: clamp(28px, 4vw, 40px);
    font-weight: 700;
    line-height: 1.2;
  }

  &__description {
    max-width: 620px;
    margin: 16px 0 0;
    color: var(--color-text-muted);
    font-size: 16px;
    line-height: 1.6;
  }

  &__item {
    width: calc((100% - 40px) / 3);
    min-width: 0;
  }

  &__image-button {
    position: relative;
    display: block;
    width: 100%;
    padding: 0;
    overflow: hidden;
    border: 0;
    border-radius: var(--radius-md);
    background: var(--color-surface-secondary);
    cursor: pointer;
    aspect-ratio: 4 / 3;

    &:hover .gallery-section__image {
      transform: scale(1.05);
    }

    &:hover .gallery-section__zoom {
      opacity: 1;
    }

    &:focus-visible {
      outline: 2px solid var(--color-primary);
      outline-offset: 4px;
    }
  }

  &__image {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s ease;
  }

  &__zoom {
    position: absolute;
    right: 16px;
    bottom: 16px;
    display: grid;
    width: 40px;
    height: 40px;
    place-items: center;
    border-radius: 50%;
    background: var(--color-surface);
    color: var(--color-text);
    font-size: 24px;
    opacity: 0;
    transition: opacity 0.2s ease;
  }

  &__caption {
    margin: 12px 0 0;
    color: var(--color-text);
    font-size: 14px;
    line-height: 1.5;
  }
}

@media (max-width: 900px) {
  .gallery-section {
    &__item {
      width: 45%;
    }

    &__zoom {
      opacity: 1;
    }
  }
}

@media (max-width: 600px) {
  .gallery-section {
    padding: 64px 0;

    &__container {
      padding: 0 16px;
    }

    &__header {
      margin-bottom: 24px;
    }

    &__item {
      width: 85%;
    }

    &__zoom {
      width: 36px;
      height: 36px;
    }
  }
}

@media (prefers-reduced-motion: reduce) {
  .gallery-section__image,
  .gallery-section__zoom {
    transition: none;
  }
}
</style>
