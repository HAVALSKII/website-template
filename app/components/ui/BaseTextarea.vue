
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
      @input="emit('update:modelValue', ($event.target as HTMLTextAreaElement).value)"
    />

    <p
      v-if="error"
      class="base-textarea__message base-textarea__message--error"
      role="alert"
    >
      {{ error }}
    </p>

    <p v-else-if="hint" class="base-textarea__message">
      {{ hint }}
    </p>
  </div>
</template>

<style lang="scss" scoped>
.base-textarea {
  display: flex;
  flex-direction: column;
  gap: 8px;

  &__label {
    font-size: 14px;
    font-weight: 600;
  }

  &__field {
    width: 100%;
    min-height: 100px;
    padding: 12px 14px;
    resize: vertical;
    color: var(--color-text);
    background: var(--color-background);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    outline: none;
    transition: var(--transition-base);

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
