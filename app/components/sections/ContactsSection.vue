
<script setup lang="ts">
import type { ContactsSectionConfig } from '~/types/page'
import type { ContactFormData } from '~/types/contact-form'

const props = defineProps<ContactsSectionConfig>()

const { contacts } = useSiteConfig()

const handleFormSubmit = (data: ContactFormData) => {
  console.log('Данные формы:', data)
}
</script>

<template>
  <section
    :id="id"
    class="contacts-section"
  >
    <BaseContainer size="xl">
      <div
        class="contacts-section__inner"
        :class="{
          'contacts-section__inner--without-form': !props.showForm,
        }"
      >
        <div class="contacts-section__content">
          <span class="contacts-section__eyebrow">
            Контакты
          </span>

          <h2 class="contacts-section__title">
            {{ title }}
          </h2>

          <p
            v-if="description"
            class="contacts-section__description"
          >
            {{ description }}
          </p>

          <div class="contacts-section__details">      
            <address class="contacts-section__list">
              <a
                v-if="contacts.phone"
                class="contacts-section__item"
                :href="`tel:${contacts.phone.replace(/[^\d+]/g, '')}`"
              >
                <span class="contacts-section__label">Телефон</span>
                <span class="contacts-section__value">{{ contacts.phone }}</span>
              </a>

              <a
                v-if="contacts.email"
                class="contacts-section__item"
                :href="`mailto:${contacts.email}`"
              >
                <span class="contacts-section__label">Электронная почта</span>
                <span class="contacts-section__value">{{ contacts.email }}</span>
              </a>

              <div
                v-if="contacts.address"
                class="contacts-section__item"
              >
                <span class="contacts-section__label">Адрес</span>
                <span class="contacts-section__value">{{ contacts.address }}</span>
              </div>
            </address>

          </div>
        </div>

        <div
          v-if="props.showForm"
          id="contact-form"
          class="contacts-section__form-panel"
          tabindex="-1"
        >
          <div class="contacts-section__form-heading">
            <span class="contacts-section__form-eyebrow">
              Обратная связь
            </span>

            <h3 class="contacts-section__form-title">
              Давайте обсудим ваш проект
            </h3>

            <p class="contacts-section__form-description">
              Оставьте контакты, и мы свяжемся с вами для обсуждения деталей.
            </p>
          </div>

          <ContactForm @submit="handleFormSubmit" />
        </div>

        <div
          v-if="props.showMap"
          class="contacts-section__map-placeholder"
        >
          <span class="contacts-section__map-label">
            Здесь будет карта
          </span>
        </div>
      </div>
    </BaseContainer>
  </section>
</template>

<style lang="scss" scoped>
.contacts-section {
  width: 100%;
  padding: 120px 0;
  background: var(--color-surface-secondary);

  &__inner {
    display: grid;
    grid-template-columns: minmax(0, 0.9fr) minmax(0, 1fr);
    align-items: start;
    gap: clamp(48px, 8vw, 112px);

    &--without-form {
      .contacts-section__content {
        grid-column: 1 / -1;
        max-width: 760px;
      }
    }
  }

  &__content {
    min-width: 0;
    padding-top: 20px;
  }

  &__eyebrow,
  &__form-eyebrow {
    display: inline-block;
    color: var(--color-primary);
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }

  &__eyebrow {
    margin-bottom: 22px;
  }

  &__title {
    max-width: 560px;
    margin: 0;
    color: var(--color-text);
    font-size: clamp(34px, 4vw, 50px);
    font-weight: 600;
    letter-spacing: -0.045em;
    line-height: 1.12;
    overflow-wrap: anywhere;
  }

  &__description {
    max-width: 480px;
    margin: 24px 0 0;
    color: var(--color-text-muted);
    font-size: 16px;
    line-height: 1.75;
  }

  &__details {
    margin-top: 56px;
  }

  &__list {
    display: flex;
    flex-direction: column;
    gap: 28px;
    margin: 0;
    font-style: normal;
  }

  &__item {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 7px;
    min-width: 0;
    color: inherit;
    text-decoration: none;
  }

  a.contacts-section__item {
    .contacts-section__value {
      transition: color var(--transition-base);
    }

    &:hover .contacts-section__value {
      color: var(--color-primary);
    }

    &:focus-visible {
      outline: 2px solid var(--color-primary);
      outline-offset: 5px;
      border-radius: 2px;
    }
  }

  &__item-icon {
    display: grid;
    flex: 0 0 44px;
    width: 44px;
    height: 44px;
    place-items: center;
    border: 1px solid var(--color-border);
    border-radius: 50%;
    background: var(--color-surface);
    color: var(--color-primary);
    font-size: 18px;
  }

  &__item-content {
    display: flex;
    flex-direction: column;
    gap: 5px;
    min-width: 0;
  }

  &__label {
    color: var(--color-text-muted);
    font-size: 13px;
  }

  &__value {
    color: var(--color-text);
    font-size: 16px;
    font-weight: 600;
    line-height: 1.5;
    overflow-wrap: anywhere;
    transition: color var(--transition-base);
  }

  &__form-panel {
    min-width: 0;
    padding: clamp(28px, 4vw, 44px);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-xl);
    background: var(--color-background);
    box-shadow: none;
    scroll-margin-top: 24px;
  }

  &__form-heading {
    margin-bottom: 32px;
  }

  &__form-eyebrow {
    margin-bottom: 16px;
  }

  &__form-title {
    margin: 0;
    color: var(--color-text);
    font-size: clamp(24px, 3vw, 30px);
    font-weight: 600;
    letter-spacing: -0.035em;
    line-height: 1.2;
  }

  &__form-description {
    margin: 14px 0 0;
    color: var(--color-text-muted);
    font-size: 14px;
    line-height: 1.7;
  }

  &__map-placeholder {
    grid-column: 1 / -1;
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 320px;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-xl);
    background: var(--color-surface);
  }

  &__map-label {
    color: var(--color-text-muted);
    font-size: 14px;
  }
}

@media (max-width: 900px) {
  .contacts-section {
    &__inner {
      gap: 48px;
    }

    &__content {
      padding-top: 8px;
    }

    &__form-panel {
      padding: 28px;
    }
  }
}

@media (max-width: 768px) {
  .contacts-section {
    padding: 88px 0;

    &__inner {
      grid-template-columns: 1fr;
      gap: 44px;
    }

    &__content {
      padding-top: 0;
    }

    &__details {
      margin-top: 36px;
    }

    &__form-panel {
      width: 100%;
    }

    &__map-placeholder {
      grid-column: 1;
      min-height: 240px;
    }
  }
}

@media (max-width: 480px) {
  .contacts-section {
    padding: 72px 0;

    &__eyebrow {
      margin-bottom: 16px;
    }

    &__description {
      margin-top: 18px;
      font-size: 15px;
    }

    &__list {
      gap: 24px;
    }

    &__item {
      gap: 14px;
    }

    &__value {
      font-size: 15px;
    }

    &__form-panel {
      padding: 24px 20px;
      border-radius: var(--radius-lg);
    }

    &__form-heading {
      margin-bottom: 26px;
    }
  }
}

@media (prefers-reduced-motion: reduce) {
  .contacts-section__value {
    transition: none;
  }
}
</style>
