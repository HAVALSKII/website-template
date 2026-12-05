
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
          <h2 class="contacts-section__title">
            {{ title }}
          </h2>

          <p
            v-if="description"
            class="contacts-section__description"
          >
            {{ description }}
          </p>

          <address class="contacts-section__list">
            <a
              v-if="contacts.phone"
              class="contacts-section__item"
              :href="`tel:${contacts.phone.replace(/[^\d+]/g, '')}`"
            >
              <span class="contacts-section__label">
                Телефон
              </span>

              <span class="contacts-section__value">
                {{ contacts.phone }}
              </span>
            </a>

            <a
              v-if="contacts.email"
              class="contacts-section__item"
              :href="`mailto:${contacts.email}`"
            >
              <span class="contacts-section__label">
                Электронная почта
              </span>

              <span class="contacts-section__value">
                {{ contacts.email }}
              </span>
            </a>

            <div
              v-if="contacts.address"
              class="contacts-section__item"
            >
              <span class="contacts-section__label">
                Адрес
              </span>

              <span class="contacts-section__value">
                {{ contacts.address }}
              </span>
            </div>
          </address>
        </div>

        <div
          v-if="props.showForm"
          class="contacts-section__form"
        >
          <h3 class="contacts-section__form-title">
            Оставить заявку
          </h3>

          <ContactForm @submit="handleFormSubmit" />
        </div>

        <div
          v-if="props.showMap"
          class="contacts-section__map-placeholder"
        >
          <span>Здесь будет карта</span>
        </div>
      </div>
    </BaseContainer>
  </section>
</template>

<style lang="scss" scoped>
.contacts-section {
  width: 100%;
  padding-block: var(--spacing-20);
  background: var(--color-surface);

  &__inner {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: start;
    gap: var(--spacing-12);

    &--without-form {
      .contacts-section__content {
        grid-column: 1 / -1;
      }
    }
  }

  &__content,
  &__form {
    min-width: 0;
  }

  &__title {
    margin-bottom: var(--spacing-5);
    color: var(--color-text);
    font-size: clamp(28px, 4vw, 42px);
    line-height: var(--line-height-tight);
    font-weight: var(--font-weight-bold);
    overflow-wrap: anywhere;
  }

  &__description {
    margin-bottom: var(--spacing-8);
    color: var(--color-text-muted);
    font-size: var(--font-size-lg);
    line-height: var(--line-height-relaxed);
  }

  &__list {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-6);
    margin: 0;
    font-style: normal;
  }

  &__item {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--spacing-2);
    min-width: 0;
    color: inherit;
    text-decoration: none;
  }

  a.contacts-section__item {
    &:hover .contacts-section__value {
      color: var(--color-primary);
    }

    &:focus-visible {
      outline: 2px solid var(--color-primary);
      outline-offset: 4px;
      border-radius: var(--radius-sm);
    }
  }

  &__label {
    color: var(--color-text-muted);
    font-size: var(--font-size-sm);
  }

  &__value {
    color: var(--color-text);
    font-size: var(--font-size-lg);
    font-weight: var(--font-weight-semibold);
    line-height: var(--line-height-base);
    overflow-wrap: anywhere;
    transition: color var(--transition-base);
  }

  &__form {
    width: 100%;
  }

  &__form-title {
    margin-bottom: var(--spacing-5);
    color: var(--color-text);
    font-size: var(--font-size-xl);
    font-weight: var(--font-weight-semibold);
  }

  &__map-placeholder {
    grid-column: 1 / -1;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    min-height: 300px;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-lg);
    background: var(--color-background);
    color: var(--color-text-muted);
  }

  @media (max-width: 768px) {
    padding-block: var(--spacing-12);

    &__inner {
      grid-template-columns: 1fr;
      gap: var(--spacing-8);
    }

    &__content,
    &__form {
      grid-column: 1;
    }

    &__map-placeholder {
      grid-column: 1;
      min-height: 240px;
    }
  }

  @media (max-width: 480px) {
    padding-block: var(--spacing-10);

    &__description {
      font-size: var(--font-size-base);
    }

    &__value {
      font-size: var(--font-size-base);
    }
  }
}
</style>
