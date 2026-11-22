
<script setup lang="ts">
defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<{
  modelValue?: string
  label?: string
  type?: 'text' | 'email' | 'tel' | 'password' | 'number' | 'url'
  placeholder?: string
  hint?: string
  error?: string
  name?: string
  id?: string
  required?: boolean
  disabled?: boolean
  autocomplete?: string
}>(), {
  modelValue: '',
  type: 'text',
  required: false,
  disabled: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const generatedId = useId()
const inputId = computed(() => props.id || generatedId)
const errorId = computed(() => `${inputId.value}-error`)
const hintId = computed(() => `${inputId.value}-hint`)

</script>

<template>
  <div class="base-input">
    <label
      v-if="label"
      class="base-input__label"
      :for="inputId"
    >
      {{ label }}
      <span v-if="required" aria-hidden="true">*</span>
    </label>

    <input
      v-bind="$attrs"
      :id="inputId"
      class="base-input__field"
      :class="{ 'base-input__field--error': error }"
      :type="type"
      :name="name"
      :value="modelValue"
      :placeholder="placeholder"
      :required="required"
      :disabled="disabled"
      :autocomplete="autocomplete"
      :aria-invalid="!!error"
      :aria-describedby="error ? errorId : hint ? hintId : undefined"
      @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
    >

    <p
      v-if="error"
      :id="errorId"
      class="base-input__message base-input__message--error"
      role="alert"
    >
      {{ error }}
    </p>

    <p
      v-else-if="hint"
      :id="hintId"
      class="base-input__message"
    >
      {{ hint }}
    </p>
  </div>
</template>

<style lang="scss" scoped>
.base-input {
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
    transition: var(--transition-base);

    &::placeholder {
      color: var(--color-text-muted);
    }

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

  &__message {
    margin: 0;
    color: var(--color-text-muted);
    font-size: 12px;

    &--error {
      color: #dc2626;
    }
  }
}
</style>
