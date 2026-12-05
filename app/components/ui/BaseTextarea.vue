
<script setup lang="ts">
defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<{
  modelValue?: string
  label?: string
  placeholder?: string
  hint?: string
  error?: string
  name?: string
  id?: string
  rows?: number
  required?: boolean
  disabled?: boolean
}>(), {
  modelValue: '',
  rows: 4,
  required: false,
  disabled: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const generatedId = useId()
const fieldId = computed(() => props.id || generatedId)
const errorId = computed(() => `${fieldId.value}-error`)
const hintId = computed(() => `${fieldId.value}-hint`)
</script>

<template>
  <div class="base-textarea">
    <label
      v-if="label"
      class="base-textarea__label"
      :for="fieldId"
    >
      {{ label }}
      <span v-if="required" aria-hidden="true">*</span>
    </label>

    <textarea
      v-bind="$attrs"
      :id="fieldId"
      class="base-textarea__field"
      :class="{ 'base-textarea__field--error': error }"
      :name="name"
      :value="modelValue"
      :placeholder="placeholder"
      :rows="rows"
      :required="required"
      :disabled="disabled"
      :aria-invalid="!!error"
      :aria-describedby="error ? errorId : hint ? hintId : undefined"
      @input="emit('update:modelValue', ($event.target as HTMLTextAreaElement).value)"
    />

    <p
      v-if="error"
      :id="errorId"
      class="base-textarea__message base-textarea__message--error"
      role="alert"
    >
      {{ error }}
    </p>

    <p
      v-else-if="hint"
      :id="hintId"
      class="base-textarea__message"
    >
      {{ hint }}
    </p>
  </div>
</template>

<style lang="scss" scoped>
.base-textarea {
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
    min-height: 112px;
    padding: 13px 15px;
    border: 1px solid var(--color-border);
    border-radius: 10px;
    outline: none;
    resize: vertical;
    background: var(--color-surface);
    color: var(--color-text);
    font: inherit;
    font-size: 14px;
    line-height: 1.6;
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
