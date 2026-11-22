
<script setup lang="ts">
const props = withDefaults(defineProps<{
  title: string
  modelValue?: boolean
  disabled?: boolean
}>(), {
  modelValue: false,
  disabled: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

const panelId = useId()
const isOpen = computed(() => props.modelValue)
</script>

<template>
  <section
    class="base-accordion"
    :class="{ 'base-accordion--open': isOpen }"
  >
    <h3 class="base-accordion__heading">
      <button
        class="base-accordion__trigger"
        type="button"
        :aria-expanded="isOpen"
        :aria-controls="panelId"
        :disabled="disabled"
        @click="emit('update:modelValue', !isOpen)"
      >
        <span>{{ title }}</span>

        <span
          class="base-accordion__icon"
          aria-hidden="true"
        >
          +
        </span>
      </button>
    </h3>

    <div
      v-show="isOpen"
      :id="panelId"
      class="base-accordion__panel"
    >
      <div class="base-accordion__content">
        <slot />
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.base-accordion {
  border-bottom: 1px solid var(--color-border);

  &__heading {
    margin: 0;
  }

  &__trigger {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    padding: 20px 0;
    text-align: left;
    font-weight: 600;
    color: var(--color-text);
    background: transparent;
    border: 0;
    cursor: pointer;

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }

  &__icon {
    font-size: 24px;
    transition: transform var(--transition-base);
  }

  &--open &__icon {
    transform: rotate(45deg);
  }

  &__content {
    padding: 0 0 20px;
    color: var(--color-text-muted);
    line-height: 1.7;
  }
}
</style>
