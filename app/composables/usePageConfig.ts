
import { pages } from '~/config/pages'

export const usePageConfig = (path: string) => {
  const normalizedPath = path.replace(/\/+$/, '') || '/'

  return pages.find((page) => {
    const pagePath = page.path.replace(/\/+$/, '') || '/'
    return pagePath === normalizedPath
  })
}
