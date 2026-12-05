
<script setup lang="ts">
import type { ProcessSectionConfig } from '~/types/page'

defineProps<ProcessSectionConfig>()
</script>

<template>
  <section :id="id" class="process-section">
    <div class="process-section__container">
      <header class="process-section__header">
        <h2 class="process-section__title">
          {{ title }}
        </h2>

        <p v-if="description" class="process-section__description">
          {{ description }}
        </p>
      </header>

      <ol class="process-section__list">
        <li
          v-for="(item, index) in items"
          :key="item.id"
          class="process-section__item"
        >
          <div class="process-section__number">
            {{ String(index + 1).padStart(2, '0') }}
          </div>

          <div class="process-section__content">
            <h3 class="process-section__item-title">
              {{ item.title }}
            </h3>

            <p class="process-section__item-description">
              {{ item.description }}
            </p>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.process-section {
  padding: 100px 0;
  background: var(--color-background);

  &__container {
    width: 100%;
    max-width: 1240px;
    margin: 0 auto;
    padding: 0 24px;
  }

  &__header {
    max-width: 700px;
    margin-bottom: 56px;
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

  &__list {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 24px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  &__item {
    position: relative;
    min-width: 0;

    &:not(:last-child)::after {
      position: absolute;
      top: 27px;
      left: 62px;
      width: calc(100% - 38px);
      height: 1px;
      background: var(--color-border);
      content: '';
    }
  }

  &__number {
    position: relative;
    z-index: 1;
    display: grid;
    width: 54px;
    height: 54px;
    margin-bottom: 24px;
    place-items: center;
    border: 1px solid var(--color-primary);
    border-radius: 50%;
    background: var(--color-surface);
    color: var(--color-primary);
    font-size: 16px;
    font-weight: 700;
  }

  &__item-title {
    margin: 0;
    color: var(--color-text);
    font-size: 17px;
    font-weight: 600;
    line-height: 1.4;
  }

  &__item-description {
    margin: 10px 0 0;
    color: var(--color-text-muted);
    font-size: 14px;
    line-height: 1.7;
  }
}

@media (max-width: 900px) {
  .process-section {
    &__list {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      row-gap: 36px;
    }

    &__item {
      &:not(:last-child)::after {
        display: none;
      }
    }
  }
}

@media (max-width: 600px) {
  .process-section {
    padding: 64px 0;

    &__container {
      padding: 0 16px;
    }

    &__header {
      margin-bottom: 36px;
    }

    &__list {
        grid-template-columns: minmax(0, 1fr);
        gap: 0;
        }

        &__item {
        display: grid;
        grid-template-columns: 54px minmax(0, 1fr);
        align-items: center;
        gap: 18px;
        min-height: 100px;
        padding: 10px 0;
        }

        &__number {
        margin: 0;
        align-self: center;
        }
  }
}
</style>
