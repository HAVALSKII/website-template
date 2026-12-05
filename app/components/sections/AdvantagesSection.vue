
<script setup lang="ts">
import type { AdvantagesSectionConfig } from '~/types/page'

defineProps<AdvantagesSectionConfig>()
</script>

<template>
  <section :id="id" class="advantages-section">
    <div class="advantages-section__container">
      <header class="advantages-section__header">
        <h2 class="advantages-section__title">
          {{ title }}
        </h2>

        <p v-if="description" class="advantages-section__description">
          {{ description }}
        </p>
      </header>

      <div class="advantages-section__grid">
        <article
          v-for="item in items"
          :key="item.id"
          class="advantages-section__card"
        >
          <div
            v-if="item.icon"
            class="advantages-section__icon"
            aria-hidden="true"
          >
            {{ item.icon }}
          </div>

          <h3 class="advantages-section__card-title">
            {{ item.title }}
          </h3>

          <p class="advantages-section__card-description">
            {{ item.description }}
          </p>
        </article>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.advantages-section {
  padding: 100px 0;
  background: var(--color-surface);

  &__container {
    width: 100%;
    max-width: 1240px;
    margin: 0 auto;
    padding: 0 24px;
  }

  &__header {
    max-width: 700px;
    margin-bottom: 40px;
  }

  &__title {
    margin: 0;
    color: var(--color-text);
    font-size: clamp(28px, 4vw, 40px);
    font-weight: 700;
    line-height: 1.2;
  }

  &__description {
    margin: 16px 0 0;
    color: var(--color-text-muted);
    font-size: 16px;
    line-height: 1.6;
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 20px;
  }

  &__card {
    min-width: 0;
    padding: 28px;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    background: var(--color-background);
    transition:
      transform 0.2s ease,
      box-shadow 0.2s ease,
      border-color 0.2s ease;

    &:hover {
      transform: translateY(-4px);
      border-color: var(--color-primary);
      box-shadow: 0 12px 30px rgb(0 0 0 / 6%);
    }
  }

  &__icon {
    display: grid;
    width: 48px;
    height: 48px;
    margin-bottom: 22px;
    place-items: center;
    border-radius: 14px;
    background: var(--color-surface-secondary);
    color: var(--color-primary);
    font-size: 24px;
    font-weight: 700;
  }

  &__card-title {
    margin: 0;
    color: var(--color-text);
    font-size: 18px;
    font-weight: 600;
    line-height: 1.4;
  }

  &__card-description {
    margin: 12px 0 0;
    color: var(--color-text-muted);
    font-size: 14px;
    line-height: 1.7;
  }
}

@media (max-width: 900px) {
  .advantages-section {
    &__grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
}

@media (max-width: 600px) {
  .advantages-section {
    padding: 64px 0;

    &__container {
      padding: 0 16px;
    }

    &__header {
      margin-bottom: 28px;
    }

    &__grid {
      grid-template-columns: minmax(0, 1fr);
      gap: 14px;
    }

    &__card {
      padding: 22px;
    }

    &__icon {
      margin-bottom: 16px;
    }
  }
}

@media (prefers-reduced-motion: reduce) {
  .advantages-section__card {
    transition: none;
  }
}
</style>
