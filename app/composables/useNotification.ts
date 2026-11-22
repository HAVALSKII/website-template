
import type {
  AppNotification,
  NotificationType,
} from '~/types/notification'

export const useNotification = () => {
  const notifications = useState<AppNotification[]>(
    'app-notifications',
    () => [],
  )

  const remove = (id: string) => {
    notifications.value = notifications.value.filter(
      item => item.id !== id,
    )
  }

  const notify = (
    message: string,
    type: NotificationType = 'info',
    duration = 4000,
  ) => {
    const id = crypto.randomUUID()

    notifications.value.push({
      id,
      message,
      type,
    })

    if (duration > 0) {
      if (import.meta.client) {
        window.setTimeout(() => remove(id), duration)
      }
    }

    return id
  }

  return {
    notifications: readonly(notifications),
    notify,
    remove,
  }
}
