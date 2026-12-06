
<script setup lang="ts">
import type { StatsSectionConfig } from '~/types/page'

defineProps<StatsSectionConfig>()
</script>

<template>
  <section :id="id" class="stats-section">
    <div class="stats-section__container">
      <header v-if="title || description" class="stats-section__header">
        <h2 v-if="title" class="stats-section__title">
          {{ title }}
        </h2>

        <p v-if="description" class="stats-section__description">
          {{ description }}
        </p>
      </header>

      <div class="stats-section__grid">
        <article
          v-for="item in items"
          :key="item.id"
          class="stats-section__item"
        >
          <div class="stats-section__value">
            {{ item.value }}
          </div>

          <h3 class="stats-section__label">
            {{ item.label }}
          </h3>

          <p v-if="item.description" class="stats-section__description">
            {{ item.description }}
          </p>
        </article>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.stats-section {
  padding: 80px 0;
  background: var(--color-surface-inverted);
  color: var(--color-text-inverted);

  &__container {
    width: 100%;
    max-width: 1240px;
    margin: 0 auto;
    padding: 0 24px;
  }

  &__header {
    max-width: 700px;
    margin-bottom: 48px;
  }

  &__title {
    margin: 0;
    font-size: clamp(28px, 4vw, 40px);
    font-weight: 700;
    line-height: 1.2;
  }

  &__header &__description {
    margin-top: 16px;
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 24px;
  }

  &__item {
    min-width: 0;
    padding: 20px 0;
  }

  &__value {
    color: var(--color-text-inverted);
    font-size: clamp(36px, 5vw, 52px);
    font-weight: 800;
    line-height: 1.1;
    overflow-wrap: anywhere;
  }

  &__label {
    margin: 16px 0 0;
    color: var(--color-text-inverted);
    font-size: 17px;
    font-weight: 600;
    line-height: 1.4;
  }

  &__description {
    margin: 10px 0 0;
    color: var(--color-text-inverted-muted);
    font-size: 14px;
    line-height: 1.6;
  }
}

@media (max-width: 900px) {
  .stats-section {
    &__grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 20px;
    }
  }
}

@media (max-width: 600px) {
  .stats-section {
    padding: 64px 0;

    &__container {
      padding: 0 16px;
    }

    &__header {
      margin-bottom: 28px;
    }

    &__grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 16px;
    }

    &__item {
      padding: 12px 0;
    }

    &__value {
      font-size: 34px;
    }

    &__label {
      margin-top: 10px;
      font-size: 14px;
    }

    &__description {
      font-size: 12px;
    }
  }
}
</style>
