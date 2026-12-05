
<script setup lang="ts">
import type { FaqSectionConfig } from '~/types/page'

defineProps<FaqSectionConfig>()

const activeItems = ref<string[]>([])

const toggleItem = (id: string) => {
  activeItems.value = activeItems.value.includes(id)
    ? activeItems.value.filter((item) => item !== id)
    : [...activeItems.value, id]
}
</script>

<template>
  <section :id="id" class="faq-section">
    <div class="faq-section__container">
      <div class="faq-section__intro">
        <span class="faq-section__eyebrow">FAQ</span>

        <h2 class="faq-section__title">
          {{ title }}
        </h2>

        <p class="faq-section__description">
          Ответы на вопросы, которые могут у вас возникнуть
        </p>
      </div>

      <div class="faq-section__list">
        <article
          v-for="(item, index) in items"
          :key="item.id"
          class="faq-section__item"
          :class="{ 'faq-section__item--active': activeItems.includes(item.id) }"
        >
          <button
            class="faq-section__question"
            type="button"
            :aria-expanded="activeItems.includes(item.id)"
            :aria-controls="`faq-answer-${item.id}`"
            @click="toggleItem(item.id)"
          >
            <span class="faq-section__number">
              {{ String(index + 1).padStart(2, '0') }}
            </span>

            <span class="faq-section__question-text">
              {{ item.question }}
            </span>

            <span class="faq-section__icon" aria-hidden="true">
              <span></span>
              <span></span>
            </span>
          </button>

          <div
            :id="`faq-answer-${item.id}`"
            class="faq-section__answer"
            :class="{ 'faq-section__answer--open': activeItems.includes(item.id) }"
            :aria-hidden="!activeItems.includes(item.id)"
          >
            <div class="faq-section__answer-inner">
              <p>{{ item.answer }}</p>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.faq-section {
  padding: 120px 0;
  background: var(--color-background);

  &__container {
    width: min(100% - var(--container-padding) * 2, 960px);
    margin: 0 auto;
  }

  &__intro {
    max-width: 620px;
    margin-bottom: 56px;
  }

  &__eyebrow {
    display: inline-block;
    margin-bottom: 20px;
    color: var(--color-primary);
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }

  &__title {
    margin: 0;
    color: var(--color-text);
    font-size: clamp(32px, 4vw, 48px);
    font-weight: 600;
    letter-spacing: -0.045em;
    line-height: 1.12;
  }

  &__description {
    margin: 20px 0 0;
    color: var(--color-text-muted);
    font-size: 16px;
    line-height: 1.7;
  }

  &__list {
    border-top: 1px solid var(--color-border);
  }

  &__item {
    border-bottom: 1px solid var(--color-border);
  }

  &__question {
    display: grid;
    width: 100%;
    grid-template-columns: 48px 1fr 40px;
    align-items: center;
    gap: 20px;
    padding: 28px 4px;
    border: 0;
    background: transparent;
    color: var(--color-text);
    text-align: left;
    cursor: pointer;
  }

  &__number {
    color: var(--color-text-muted);
    font-size: 13px;
    font-weight: 500;
    font-variant-numeric: tabular-nums;
  }

  &__question-text {
    font-size: 18px;
    font-weight: 500;
    line-height: 1.45;
    transition: color var(--transition-base);
  }

  &__icon {
    position: relative;
    display: grid;
    width: 36px;
    height: 36px;
    place-items: center;
    border: 1px solid var(--color-border);
    border-radius: 50%;
    transition:
      background var(--transition-base),
      border-color var(--transition-base),
      transform var(--transition-base);

    span {
      position: absolute;
      width: 12px;
      height: 1.5px;
      border-radius: 2px;
      background: var(--color-text);
      transition: transform var(--transition-base);

      &:last-child {
        transform: rotate(90deg);
      }
    }
  }

  &__answer {
    display: grid;
    grid-template-rows: 0fr;
    transition: grid-template-rows 300ms ease;

    &--open {
      grid-template-rows: 1fr;
    }
  }

  &__answer-inner {
    overflow: hidden;

    p {
      max-width: 680px;
      margin: 0;
      padding: 0 60px 28px 72px;
      color: var(--color-text-muted);
      font-size: 15px;
      line-height: 1.8;
    }
  }

  &__item--active {
    .faq-section__question-text {
      color: var(--color-primary);
    }

    .faq-section__icon {
      transform: rotate(180deg);
      border-color: var(--color-primary);
      background: var(--color-primary);

      span {
        background: #fff;

        &:last-child {
          transform: rotate(0);
        }
      }
    }
  }

  &__question:focus-visible {
    outline: 2px solid var(--color-primary);
    outline-offset: 4px;
    border-radius: 4px;
  }
}

@media (max-width: 768px) {
  .faq-section {
    padding: 88px 0;

    &__intro {
      margin-bottom: 36px;
    }

    &__question {
      grid-template-columns: 32px 1fr 36px;
      gap: 12px;
      padding: 22px 0;
    }

    &__question-text {
      font-size: 16px;
    }

    &__answer-inner p {
      padding: 0 44px 24px;
      font-size: 14px;
    }
  }
}

@media (max-width: 480px) {
  .faq-section {
    padding: 72px 0;

    &__question {
      grid-template-columns: 26px 1fr 32px;
      gap: 10px;
    }

    &__number {
      font-size: 11px;
    }

    &__question-text {
      font-size: 15px;
    }

    &__icon {
      width: 32px;
      height: 32px;
    }

    &__answer-inner p {
      padding: 0 0 22px 36px;
    }
  }
}

@media (prefers-reduced-motion: reduce) {
  .faq-section__answer,
  .faq-section__icon,
  .faq-section__icon span,
  .faq-section__question-text {
    transition: none;
  }
}
</style>
