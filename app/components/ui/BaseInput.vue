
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
  gap: 9px;

  &__label {
    color: var(--color-text);
    font-size: 13px;
    font-weight: 500;

    span {
      margin-left: 2px;
      color: var(--color-text-muted);
    }
  }

  &__field {
    width: 100%;
    min-height: 48px;
    padding: 12px 15px;
    border: 1px solid var(--color-border);
    border-radius: 10px;
    outline: none;
    background: var(--color-surface);
    color: var(--color-text);
    font: inherit;
    font-size: 14px;
    transition:
      border-color var(--transition-base),
      box-shadow var(--transition-base);

    &::placeholder {
      color: var(--color-text-muted);
      opacity: 0.7;
    }

    &:hover:not(:disabled) {
      border-color: #d5d1c9;
    }

    &:focus-visible {
      border-color: #a9a59d;
      box-shadow: 0 0 0 3px rgb(32 37 45 / 5%);
    }

    &:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    &--error {
      border-color: var(--color-error);

      &:focus-visible {
        box-shadow: 0 0 0 3px rgb(214 69 69 / 8%);
      }
    }
  }

  &__message {
    margin: 0;
    color: var(--color-text-muted);
    font-size: 12px;
    line-height: 1.5;

    &--error {
      color: var(--color-error);
    }
  }
}
</style>
