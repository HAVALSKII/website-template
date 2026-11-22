
<script setup lang="ts">
const isModalOpen = ref(false)
const isAccordionOpen = ref(false)

const { notify } = useNotification()

const breadcrumbs = [
  { label: 'Главная', href: '/' },
  { label: 'Компоненты', href: '/ui-kit' },
  { label: 'UI Kit' },
]

</script>

<template>
  <BaseContainer size="xl">
    <div class="ui-kit-page">
      <h1>UI Kit</h1>

      <section>
        <h2>Modal</h2>

        <BaseButton @click="isModalOpen = true">
          Открыть модальное окно
        </BaseButton>

       

        <BaseModal
          v-model="isModalOpen"
          title="Пример модального окна"
        >
          <p>Содержимое модального окна.</p>

          <template #footer>
            <BaseButton
              variant="outline"
              @click="isModalOpen = false"
            >
              Закрыть
            </BaseButton>
          </template>
        </BaseModal>
      </section>

      <section>
        <h2>Accordion</h2>

        <BaseAccordion
          v-model="isAccordionOpen"
          title="Что такое универсальный шаблон?"
        >
          Это единая кодовая база для создания
          индивидуальных сайтов.
        </BaseAccordion>
      </section>

      <section>
        <h2>Breadcrumbs</h2>
        <BaseBreadcrumbs :items="breadcrumbs" />
      </section>

      <section>
        <h2>Notifications</h2>

        <div class="ui-kit-page__buttons">
          <BaseButton
            @click="notify('Операция выполнена', 'success')"
          >
            Success
          </BaseButton>

          <BaseButton
            variant="secondary"
            @click="notify('Произошла ошибка', 'error')"
          >
            Error
          </BaseButton>

          <BaseButton
            variant="outline"
            @click="notify('Проверьте данные', 'warning')"
          >
            Warning
          </BaseButton>
        </div>
      </section>
    </div>
  </BaseContainer>
</template>

<style lang="scss" scoped>
.ui-kit-page {
  max-width: 800px;
  margin-inline: auto;
  padding-block: 48px;

  section {
    margin-top: 40px;
  }

  h2 {
    margin-bottom: 20px;
  }

  &__buttons {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
  }
}
</style>
