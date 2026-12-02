
<script setup lang="ts">
import type { ContactFormData } from '~/types/contact-form'

const emit = defineEmits<{
  submit: [data: ContactFormData]
}>()

const form = reactive<ContactFormData>({
  name: '',
  phone: '',
  message: '',
})

const errors = reactive({
  name: '',
  phone: '',
  message: '',
})

const isSubmitted = ref(false)

const formatRussianPhone = (value: string): string => {
  let digits = value.replace(/\D/g, '')

  if (!digits) return ''

  if (digits.startsWith('7') || digits.startsWith('8')) {
    digits = digits.slice(1)
  }

  digits = digits.slice(0, 10)

  const parts = [
    digits.slice(0, 3),
    digits.slice(3, 6),
    digits.slice(6, 8),
    digits.slice(8, 10),
  ]

  let result = '+7'

  if (parts[0]) result += ` (${parts[0]}`
  if (parts[0]?.length === 3 && parts[1]) result += `) ${parts[1]}`
  if (parts[1]?.length === 3 && parts[2]) result += `-${parts[2]}`
  if (parts[2]?.length === 2 && parts[3]) result += `-${parts[3]}`

  return result
}

const clearSubmittedState = () => {
  isSubmitted.value = false
}

const handleNameValue = (value: string) => {
  form.name = value
  errors.name = ''
  clearSubmittedState()
}

const handlePhoneValue = (value: string) => {
  form.phone = formatRussianPhone(value)
  errors.phone = ''
  clearSubmittedState()
}

const handleMessageValue = (value: string) => {
  form.message = value
  errors.message = ''
  clearSubmittedState()
}

const validate = () => {
  errors.name = ''
  errors.phone = ''
  errors.message = ''

  if (form.name.trim().length < 2) {
    errors.name = 'Введите имя (не менее 2 символов)'
  }

  const phoneDigits = form.phone.replace(/\D/g, '')

  if (
    !/^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/.test(form.phone) ||
    phoneDigits.length !== 11
  ) {
    errors.phone = 'Введите корректный номер телефона'
  }

  if (form.message.trim().length < 5) {
    errors.message = 'Сообщение должно содержать не менее 5 символов'
  }

  return !errors.name && !errors.phone && !errors.message
}

const handleSubmit = () => {
  if (isSubmitted.value || !validate()) return

  const data: ContactFormData = {
    name: form.name.trim(),
    phone: form.phone.trim(),
    message: form.message.trim(),
  }

  emit('submit', data)

  form.name = ''
  form.phone = ''
  form.message = ''

  isSubmitted.value = true
}
</script>

<template>
  <form
    class="contact-form"
    novalidate
    @submit.prevent="handleSubmit"
  >
    <BaseInput
      :model-value="form.name"
      label="Ваше имя"
      name="name"
      placeholder="Введите имя"
      autocomplete="name"
      required
      :error="errors.name"
      @update:model-value="handleNameValue"
    />

    <BaseInput
      :model-value="form.phone"
      label="Телефон"
      name="phone"
      type="tel"
      placeholder="+7 (999) 123-45-67"
      autocomplete="tel"
      inputmode="tel"
      maxlength="18"
      required
      :error="errors.phone"
      @update:model-value="handlePhoneValue"
    />

    <BaseTextarea
      :model-value="form.message"
      label="Сообщение"
      name="message"
      placeholder="Опишите ваш вопрос..."
      :rows="4"
      required
      :error="errors.message"
      @update:model-value="handleMessageValue"
    />

    <BaseButton
      type="submit"
      size="lg"
      block
      :disabled="isSubmitted"
    >
      {{ isSubmitted ? 'Данные проверены' : 'Отправить заявку' }}
    </BaseButton>

    <p
      v-if="isSubmitted"
      class="contact-form__status"
      role="status"
    >
      Данные проверены и подготовлены. Отправка станет доступна после подключения сервера.
    </p>

    <p class="contact-form__notice">
      Нажимая кнопку, вы соглашаетесь на обработку персональных данных.
    </p>
  </form>
</template>

<style lang="scss" scoped>
.contact-form {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-5);

  &__status {
    margin: 0;
    padding: var(--spacing-4);
    color: var(--color-success);
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    font-size: var(--font-size-sm);
    line-height: var(--line-height-base);
  }

  &__notice {
    margin: 0;
    color: var(--color-text-muted);
    font-size: var(--font-size-xs);
    line-height: var(--line-height-base);
  }
}
</style>
