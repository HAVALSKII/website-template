
<script setup lang="ts">
const props = withDefaults(defineProps<{
  modelValue?: boolean
  label?: string
  name?: string
  id?: string
  error?: string
  disabled?: boolean
  required?: boolean
}>(), {
  modelValue: false,
  disabled: false,
  required: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

const generatedId = useId()
const checkboxId = computed(() => props.id || generatedId)
</script>

<template>
  <div class="base-checkbox">
    <label class="base-checkbox__label" :for="checkboxId">
      <input
        :id="checkboxId"
        class="base-checkbox__field"
        type="checkbox"
        :name="name"
        :checked="modelValue"
        :disabled="disabled"
        :required="required"
        :aria-invalid="!!error"
        @change="emit('update:modelValue', ($event.target as HTMLInputElement).checked)"
      >

      <span class="base-checkbox__text">
        <slot>{{ label }}</slot>
      </span>
    </label>

    <p v-if="error" class="base-checkbox__error" role="alert">
      {{ error }}
    </p>
  </div>
</template>

<style lang="scss" scoped>
.base-checkbox {
  &__label {
    display: inline-flex;
    align-items: flex-start;
    gap: 10px;
    cursor: pointer;
  }

  &__field {
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    margin: 2px 0 0;
    accent-color: var(--color-primary);

    &:disabled {
      cursor: not-allowed;
    }
  }

  &__text {
    font-size: 14px;
    line-height: 1.5;
  }

  &__error {
    margin: 6px 0 0 28px;
    color: #dc2626;
    font-size: 12px;
  }
}
</style>
