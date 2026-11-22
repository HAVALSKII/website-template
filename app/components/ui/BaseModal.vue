
<script setup lang="ts">
const props = withDefaults(defineProps<{
  modelValue: boolean
  title?: string
  closeOnOverlay?: boolean
  closeOnEscape?: boolean
}>(), {
  closeOnOverlay: true,
  closeOnEscape: true,
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

const dialogRef = ref<HTMLDialogElement | null>(null)
const titleId = useId()

const syncDialog = async (isOpen: boolean) => {
  if (!import.meta.client) return

  await nextTick()

  const dialog = dialogRef.value

  if (!dialog) return

  if (isOpen && !dialog.open) {
    dialog.showModal()
  } else if (!isOpen && dialog.open) {
    dialog.close()
  }
}

watch(() => props.modelValue, syncDialog)

onMounted(() => {
  syncDialog(props.modelValue)
})

onBeforeUnmount(() => {
  if (dialogRef.value?.open) {
    dialogRef.value.close()
  }
})

const close = () => {
  emit('update:modelValue', false)
}

const handleCancel = (event: Event) => {
  event.preventDefault()

  if (props.closeOnEscape) {
    close()
  }
}

const handleOverlayClick = (event: MouseEvent) => {
  if (
    props.closeOnOverlay &&
    event.target === dialogRef.value
  ) {
    close()
  }
}
</script>

<template>
  <Teleport to="body">
    <dialog
      ref="dialogRef"
      class="base-modal"
      :aria-labelledby="title ? titleId : undefined"
      @cancel="handleCancel"
      @click="handleOverlayClick"
    >
      <div class="base-modal__content">
        <header class="base-modal__header">
          <h2
            v-if="title"
            :id="titleId"
            class="base-modal__title"
          >
            {{ title }}
          </h2>

          <button
            type="button"
            class="base-modal__close"
            aria-label="Закрыть окно"
            @click="close"
          >
            &times;
          </button>
        </header>

        <div class="base-modal__body">
          <slot />
        </div>

        <footer
          v-if="$slots.footer"
          class="base-modal__footer"
        >
          <slot name="footer" />
        </footer>
      </div>
    </dialog>
  </Teleport>
</template>

<style lang="scss" scoped>
.base-modal {
  width: min(560px, calc(100% - 32px));
  max-width: none;
  max-height: calc(100% - 32px);
  padding: 0;
  overflow: auto;
  color: var(--color-text);
  background: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);

  &::backdrop {
    background: rgb(15 23 42 / 55%);
    backdrop-filter: blur(3px);
  }

  &__content {
    padding: 24px;
  }

  &__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    margin-bottom: 20px;
  }

  &__title {
    margin: 0;
    font-size: 20px;
  }

  &__close {
    display: grid;
    place-items: center;
    width: 36px;
    height: 36px;
    padding: 0;
    font-size: 26px;
    color: var(--color-text-muted);
    background: transparent;
    border: 0;
    border-radius: var(--radius-sm);
  }

  &__footer {
    display: flex;
    justify-content: flex-end;
    gap: 12px;
    margin-top: 24px;
  }
}
</style>
