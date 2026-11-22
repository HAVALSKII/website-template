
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
  border-radius: var(--radius-md);
  font-weight: 600;
  transition: var(--transition-base);

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  &--primary {
    color: #fff;
    background: var(--color-primary);

    &:hover:not(:disabled) {
      opacity: 0.85;
    }
  }

  &--secondary {
    color: #fff;
    background: var(--color-secondary);
  }

  &--outline {
    color: var(--color-primary);
    border-color: var(--color-primary);
    background: transparent;
  }

  &--sm {
    min-height: 32px;
    padding: 6px 12px;
  }

  &--md {
    min-height: 40px;
    padding: 8px 18px;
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
