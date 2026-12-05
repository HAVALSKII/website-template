
<script setup lang="ts">
import type { ReviewsSectionConfig } from '~/types/page'

defineProps<ReviewsSectionConfig>()
</script>

<template>
  <section :id="id" class="reviews-section">
    <div class="reviews-section__container">
      <header class="reviews-section__header">
        <h2 class="reviews-section__title">
          {{ title }}
        </h2>

        <p v-if="description" class="reviews-section__description">
          {{ description }}
        </p>
      </header>

      <BaseCarousel :show-controls="items.length > 3" :gap="20">
        <article
          v-for="review in items"
          :key="review.id"
          class="reviews-section__item"
        >
          <div class="reviews-section__card">
            <div class="reviews-section__top">
              <div class="reviews-section__author">
                <span class="reviews-section__avatar" aria-hidden="true">
                  {{ review.name.charAt(0).toUpperCase() }}
                </span>

                <div class="reviews-section__author-info">
                  <h3 class="reviews-section__name">
                    {{ review.name }}
                  </h3>

                  <time
                    v-if="review.date"
                    class="reviews-section__date"
                  >
                    {{ review.date }}
                  </time>
                </div>
              </div>

              <span
                v-if="review.source"
                class="reviews-section__source"
              >
                {{ review.source }}
              </span>
            </div>

            <div
              class="reviews-section__rating"
              :aria-label="`Оценка: ${review.rating} из 5`"
              role="img"
            >
              <span
                v-for="star in 5"
                :key="star"
                class="reviews-section__star"
                :class="{ 'reviews-section__star--active': star <= review.rating }"
                aria-hidden="true"
              >
                ★
              </span>
            </div>

            <p class="reviews-section__text">
              {{ review.text }}
            </p>
          </div>
        </article>
      </BaseCarousel>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.reviews-section {
  padding: 100px 0;
  background: var(--color-background);

  &__container {
    width: 100%;
    max-width: 1240px;
    margin: 0 auto;
    padding: 0 24px;
  }

  &__header {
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

  &__card {
    display: flex;
    height: 100%;
    min-height: 250px;
    flex-direction: column;
    padding: 24px;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    background: var(--color-surface);
  }

  &__top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
  }

  &__author {
    display: flex;
    min-width: 0;
    align-items: center;
    gap: 12px;
  }

  &__avatar {
    display: grid;
    width: 44px;
    height: 44px;
    flex: 0 0 44px;
    place-items: center;
    border-radius: 50%;
    background: var(--color-surface-secondary);
    color: var(--color-primary);
    font-size: 18px;
    font-weight: 700;
  }

  &__author-info {
    min-width: 0;
  }

  &__name {
    margin: 0;
    color: var(--color-text);
    font-size: 15px;
    font-weight: 600;
    line-height: 1.4;
    overflow-wrap: anywhere;
  }

  &__date {
    display: block;
    margin-top: 3px;
    color: var(--color-text-muted);
    font-size: 12px;
  }

  &__source {
    flex: 0 0 auto;
    padding: 5px 9px;
    border-radius: 20px;
    background: var(--color-surface-secondary);
    color: var(--color-text-muted);
    font-size: 11px;
  }

  &__rating {
    display: flex;
    gap: 3px;
    margin-top: 22px;
  }

  &__star {
    color: var(--color-border);
    font-size: 18px;

    &--active {
      color: #e6a23c;
    }
  }

  &__text {
    margin: 14px 0 0;
    color: var(--color-text);
    font-size: 14px;
    line-height: 1.7;
    overflow-wrap: anywhere;
  }
}

@media (max-width: 900px) {
  .reviews-section {
    &__item {
      width: 45%;
    }
  }
}

@media (max-width: 600px) {
  .reviews-section {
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

    &__card {
      min-height: 230px;
      padding: 20px;
    }
  }
}
</style>
