export const usePublicAssetUrl = (path?: string) => {
  const { app } = useRuntimeConfig()

  return computed(() => {
    if (!path) return ''

    // Внешние URL и специальные схемы не изменяем
    if (/^(https?:)?\/\//i.test(path) || /^(data|blob):/i.test(path)) {
      return path
    }

    const baseURL = app.baseURL.endsWith('/')
      ? app.baseURL
      : `${app.baseURL}/`

    const cleanPath = path.replace(/^\/+/, '')

    return `${baseURL}${cleanPath}`
  })
}