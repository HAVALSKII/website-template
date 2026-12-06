
<script setup lang="ts">
defineOptions({
  inheritAttrs: false,
})

type ButtonVariant = 'primary' | 'secondary' | 'outline'
type ButtonSize = 'sm' | 'md' | 'lg'

withDefaults(
  defineProps<{
    variant?: ButtonVariant
    size?: ButtonSize
    disabled?: boolean
    block?: boolean
    type?: 'button' | 'submit' | 'reset'
  }>(),
  {
    variant: 'primary',
    size: 'md',
    disabled: false,
    block: false,
    type: 'button',
  },
)
</script>

<template>
  <button
    v-bind="$attrs"
    class="base-button"
    :class="[
      `base-button--${variant}`,
      `base-button--${size}`,
      { 'base-button--block': block },
    ]"
    :type="type"
    :disabled="disabled"
  >
    <slot />
  </button>
</template>

<style lang="scss" scoped>
.base-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid transparent;
  border-radius: 10px;
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition:
    background var(--transition-base),
    border-color var(--transition-base),
    color var(--transition-base),
    opacity var(--transition-base);

  &:focus-visible {
    outline: 2px solid var(--color-primary);
    outline-offset: 4px;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  &--primary {
    background: var(--color-primary);
    color: #fff;

    &:hover:not(:disabled) {
      background: var(--color-primary-hover);
    }
  }

  &--secondary {
    background: var(--color-button-secondary-bg);
    color: var(--color-button-secondary-text);

    &:hover:not(:disabled) {
      background: var(--color-button-secondary-hover);
    }
  }

  &--outline {
    border-color: var(--color-border);
    background: transparent;
    color: var(--color-text);

    &:hover:not(:disabled) {
      border-color: #c9c5bd;
      background: var(--color-surface-secondary);
    }
  }

  &--sm {
    min-height: 34px;
    padding: 7px 14px;
  }

  &--md {
    min-height: 42px;
    padding: 9px 18px;
  }

  &--lg {
    min-height: 48px;
    padding: 12px 24px;
  }

  &--block {
    width: 100%;
  }
}
</style>
