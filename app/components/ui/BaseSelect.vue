
<script setup lang="ts">
interface SelectOption {
  label: string
  value: string
  disabled?: boolean
}

const props = withDefaults(defineProps<{
  modelValue?: string
  label?: string
  placeholder?: string
  options: SelectOption[]
  error?: string
  name?: string
  id?: string
  required?: boolean
  disabled?: boolean
}>(), {
  modelValue: '',
  placeholder: 'Выберите вариант',
  required: false,
  disabled: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const generatedId = useId()
const fieldId = computed(() => props.id || generatedId)
const errorId = computed(() => `${fieldId.value}-error`)
</script>

<template>
  <div class="base-select">
    <label
      v-if="label"
      class="base-select__label"
      :for="fieldId"
    >
      {{ label }}
      <span v-if="required" aria-hidden="true">*</span>
    </label>

    <select
      :id="fieldId"
      class="base-select__field"
      :class="{ 'base-select__field--error': error }"
      :name="name"
      :value="modelValue"
      :required="required"
      :disabled="disabled"
      :aria-invalid="!!error"
      :aria-describedby="error ? errorId : undefined"
      @change="emit('update:modelValue', ($event.target as HTMLSelectElement).value)"
    >
      <option value="" disabled>
        {{ placeholder }}
      </option>

      <option
        v-for="option in options"
        :key="option.value"
        :value="option.value"
        :disabled="option.disabled"
      >
        {{ option.label }}
      </option>
    </select>

    <p
      v-if="error"
      :id="errorId"
      class="base-select__error"
      role="alert"
    >
      {{ error }}
    </p>
  </div>
</template>

<style lang="scss" scoped>
.base-select {
  display: flex;
  flex-direction: column;
  gap: 8px;

  &__label {
    font-size: 14px;
    font-weight: 600;
  }

  &__field {
    width: 100%;
    min-height: 44px;
    padding: 10px 14px;
    color: var(--color-text);
    background: var(--color-background);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    outline: none;
    cursor: pointer;

    &:focus {
      border-color: var(--color-primary);
    }

    &:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    &--error {
      border-color: #dc2626;
    }
  }

  &__error {
    margin: 0;
    color: #dc2626;
    font-size: 12px;
  }
}
</style>
