
<script setup lang="ts">
import type { FaqSectionConfig } from '~/types/page'

defineProps<FaqSectionConfig>()
</script>

<template>
  <section class="faq-section">
    <BaseContainer size="lg">
      <header class="faq-section__header">
        <h2 class="faq-section__title">
          {{ title }}
        </h2>
      </header>

      <div class="faq-section__list">
        <details
          v-for="item in items"
          :key="item.id"
          class="faq-section__item"
        >
          <summary class="faq-section__question">
            <span>{{ item.question }}</span>

            <span class="faq-section__icon" aria-hidden="true">
              +
            </span>
          </summary>

          <div class="faq-section__answer">
            {{ item.answer }}
          </div>
        </details>
      </div>
    </BaseContainer>
  </section>
</template>

<style lang="scss" scoped>
.faq-section {
  width: 100%;
  padding-block: var(--spacing-20);

  &__header {
    margin-bottom: var(--spacing-10);
  }

  &__title {
    margin: 0;
    color: var(--color-text);
    font-size: clamp(28px, 4vw, 42px);
    line-height: var(--line-height-tight);
    font-weight: var(--font-weight-bold);
  }

  &__list {
    border-top: 1px solid var(--color-border);
  }

  &__item {
    border-bottom: 1px solid var(--color-border);
  }

  &__question {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--spacing-5);
    padding-block: var(--spacing-6);
    color: var(--color-text);
    font-size: var(--font-size-lg);
    font-weight: var(--font-weight-semibold);
    line-height: var(--line-height-base);
    cursor: pointer;
    list-style: none;

    &::-webkit-details-marker {
      display: none;
    }
  }

  &__icon {
    flex-shrink: 0;
    color: var(--color-primary);
    font-size: 26px;
    font-weight: var(--font-weight-regular);
    transition: transform var(--transition-base);
  }

  &__item[open] &__icon {
    transform: rotate(45deg);
  }

  &__answer {
    padding: 0 var(--spacing-10) var(--spacing-6) 0;
    color: var(--color-text-muted);
    font-size: var(--font-size-base);
    line-height: var(--line-height-relaxed);
    white-space: pre-line;
  }

  &__question:focus-visible {
    outline: 2px solid var(--color-primary);
    outline-offset: 4px;
  }

  @media (max-width: 600px) {
    padding-block: var(--spacing-12);

    &__header {
      margin-bottom: var(--spacing-8);
    }

    &__question {
      padding-block: var(--spacing-5);
      font-size: var(--font-size-base);
    }

    &__answer {
      font-size: var(--font-size-sm);
    }
  }
}
</style>
