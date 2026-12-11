
<script setup lang="ts">
import type { CtaSectionConfig } from '~/types/page'

withDefaults(defineProps<CtaSectionConfig>(), {
  variant: 'dark',
  align: 'left',
})
</script>

<template>
  <section
    :id="id"
    class="cta-section"
    :class="[
      `cta-section--${variant}`,
      `cta-section--${align}`,
    ]"
  >
    <div class="cta-section__container">
      <div class="cta-section__content">
        <h2 class="cta-section__title">
          {{ title }}
        </h2>

        <p v-if="description" class="cta-section__description">
          {{ description }}
        </p>

        <div class="cta-section__actions">
          <NuxtLink
            class="cta-section__button cta-section__button--primary"
            :to="button.href"
          >
            {{ button.label }}
          </NuxtLink>

          <NuxtLink
            v-if="secondaryButton"
            class="cta-section__button cta-section__button--outline"
            :to="secondaryButton.href"
          >
            {{ secondaryButton.label }}
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.cta-section {
  padding: 88px 0;

  &__container {
    width: 100%;
    max-width: 1240px;
    margin: 0 auto;
    padding: 0 24px;
  }

  &__content {
    max-width: 760px;
  }

  &__title {
    margin: 0;
    font-size: clamp(30px, 4vw, 44px);
    font-weight: 700;
    line-height: 1.2;
  }

  &__description {
    max-width: 620px;
    margin: 18px 0 0;
    font-size: 16px;
    line-height: 1.7;
  }

  &__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 14px;
    margin-top: 32px;
  }

  &--dark {
    background: var(--color-surface-inverted);
    color: var(--color-text-inverted);

    .cta-section__description {
      color: var(--color-text-inverted-muted);
    }
  }

  &--light {
    background: var(--color-surface-secondary);
    color: var(--color-text);

    .cta-section__description {
      color: var(--color-text-muted);
    }
  }

  &--center {
    .cta-section__content {
      margin: 0 auto;
      text-align: center;
    }

    .cta-section__description {
      margin-right: auto;
      margin-left: auto;
    }

    .cta-section__actions {
      justify-content: center;
    }
  }

  &--left {
    .cta-section__content {
      margin-right: auto;
    }
  }

  &__button {
    display: inline-flex;
    min-height: 52px;
    align-items: center;
    justify-content: center;
    padding: 0 26px;
    border: 1px solid transparent;
    border-radius: var(--radius-md);
    font-size: 15px;
    font-weight: 600;
    text-align: center;
    text-decoration: none;
    transition:
      background 0.2s ease,
      color 0.2s ease,
      border-color 0.2s ease;

    &:focus-visible {
      outline: 2px solid var(--color-primary);
      outline-offset: 3px;
    }

    &--primary {
      background: var(--color-primary);
      color: #fff;

      &:hover {
        background: var(--color-primary-hover);
      }
    }

    &--outline {
      border-color: currentColor;
      color: inherit;

      &:hover {
        background: rgb(255 255 255 / 10%);
      }
    }
  }
}

@media (max-width: 600px) {
  .cta-section {
    padding: 64px 0;

    &__container {
      padding: 0 16px;
    }

    &__actions {
      flex-direction: column;
      align-items: stretch;
      gap: 12px;
      margin-top: 26px;
    }
  }

  .cta-section__button {
    width: 100%;
  }
}
</style>
