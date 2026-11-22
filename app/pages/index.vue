
<script setup lang="ts">
const form = reactive({
  name: '',
  email: '',
  phone: '',
  message: '',
  agreement: false,
  service: '',
})

const services = [
  { label: 'Разработка сайта', value: 'website' },
  { label: 'Дизайн', value: 'design' },
  { label: 'Другое', value: 'other' },
]
</script>

<template>
  <main class="home-page">
    <BaseContainer size="xl">
      <section class="home-page__hero">
        <span class="home-page__label">
          Nuxt 4 · Website Template
        </span>

        <h1 class="home-page__title">
          Универсальная основа для клиентских сайтов
        </h1>

        <p class="home-page__description">
          Единая архитектура, переиспользуемые компоненты
          и индивидуальная конфигурация каждого проекта.
        </p>

        <form class="feedback-form" @submit.prevent>
          <BaseInput
            v-model="form.name"
            label="Ваше имя"
            placeholder="Введите имя"
            autocomplete="name"
            required
          />

          <BaseInput
            v-model="form.email"
            label="Email"
            type="email"
            placeholder="example@mail.ru"
            autocomplete="email"
            required
          />

          <BaseInput
            v-model="form.phone"
            label="Телефон"
            type="tel"
            autocomplete="tel"
          />

          <BaseSelect
            v-model="form.service"
            label="Услуга"
            :options="services"
          />

          <BaseTextarea
            v-model="form.message"
            label="Сообщение"
            placeholder="Опишите вашу задачу"
          />

          <BaseCheckbox v-model="form.agreement">
            Я согласен на обработку персональных данных
          </BaseCheckbox>

          <BaseButton type="submit" block>
            Отправить заявку
          </BaseButton>
        </form>
      </section>
    </BaseContainer>
  </main>
</template>

<style lang="scss">

.home-page {
  width: 100%;
  padding-block: 60px;

  &__hero {
    width: 100%;
    max-width: 760px;
    margin-inline: auto;
    text-align: center;
  }

  &__label {
    color: var(--color-primary);
    font-weight: 600;
  }

  &__title {
    margin-block: 24px;
    font-size: clamp(36px, 6vw, 64px);
    line-height: 1.1;
  }

  &__description {
    max-width: 580px;
    margin: 0 auto 32px;
    color: var(--color-text-muted);
    line-height: 1.7;
  }
}

.feedback-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
  max-width: 520px;
  margin: 48px auto 0;
  text-align: left;
}

</style>
