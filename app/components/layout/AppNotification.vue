
<script setup lang="ts">
console.log('AppNotification component loaded')
const { notifications, remove } = useNotification()

</script>

<template>
  <Teleport to="body">
    <div
      class="app-notification"
      aria-label="Уведомления"
    >
      <TransitionGroup name="notification">
        <div
          v-for="notification in notifications"
          :key="notification.id"
          class="app-notification__item"
          :class="`app-notification__item--${notification.type}`"
          role="status"
        >
          <span class="app-notification__message">
            {{ notification.message }}
          </span>

          <button
            type="button"
            class="app-notification__close"
            aria-label="Закрыть уведомление"
            @click="remove(notification.id)"
          >
            &times;
          </button>
        </div>
      </TransitionGroup>
    </div>
  </Teleport>
</template>

<style lang="scss" scoped>
.app-notification {
  position: fixed;
  z-index: 1000;
  right: max(16px, env(safe-area-inset-right));
  bottom: max(16px, env(safe-area-inset-bottom));
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 12px;
  width: min(380px, calc(100vw - 32px));
  max-width: calc(100vw - 32px);
  pointer-events: none;

  &__item {
    display: flex;
    width: 100%;
    min-width: 0;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 16px;
    border: 1px solid var(--color-border);
    border-left: 4px solid var(--color-primary);
    border-radius: var(--radius-md);
    background: var(--color-background);
    box-shadow: 0 8px 24px rgb(0 0 0 / 10%);
    pointer-events: auto;

    &--success {
      border-left-color: #16a34a;
    }

    &--error {
      border-left-color: #dc2626;
    }

    &--warning {
      border-left-color: #d97706;
    }

    &--info {
      border-left-color: #2563eb;
    }
  }

  &__message {
    min-width: 0;
    overflow-wrap: anywhere;
    font-size: 14px;
    line-height: 1.5;
  }

  &__close {
    flex: 0 0 auto;
    border: 0;
    background: transparent;
    color: var(--color-text-muted);
    font-size: 22px;
    cursor: pointer;
  }
}

.notification-enter-active,
.notification-leave-active {
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}

.notification-enter-from,
.notification-leave-to {
  opacity: 0;
  transform: translateY(8px);
}

.notification-leave-active {
  position: absolute;
  right: 0;
  bottom: 0;
  width: 100%;
}

@media (prefers-reduced-motion: reduce) {
  .notification-enter-active,
  .notification-leave-active {
    transition: none;
  }
}
</style>
