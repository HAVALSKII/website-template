export const usePublicAssetUrl = () => {
  const { app } = useRuntimeConfig()

  return (path?: string): string => {
    if (!path) return ''

    // Не изменяем внешние URL и специальные схемы
    if (/^(https?:)?\/\//i.test(path) || /^(data|blob):/i.test(path)) {
      return path
    }

    const baseURL = app.baseURL.endsWith('/')
      ? app.baseURL
      : `${app.baseURL}/`

    const cleanPath = path.replace(/^\/+/, '')

    return `${baseURL}${cleanPath}`
  }
}