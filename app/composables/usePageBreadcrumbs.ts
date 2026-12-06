
import { pages } from '~/config/pages'

interface BreadcrumbItem {
  label: string
  href?: string
}

export const usePageBreadcrumbs = (path: string): BreadcrumbItem[] => {
  const normalizedPath = path.replace(/\/+$/, '') || '/'

  const breadcrumbs: BreadcrumbItem[] = [
    {
      label: 'Главная',
      href: '/',
    },
  ]

  if (normalizedPath === '/') {
    return []
  }

  const parentPages = pages
    .filter((page) => {
      if (page.path === '/') return false

      const normalizedPagePath = page.path.replace(/\/+$/, '')

      return normalizedPath.startsWith(`${normalizedPagePath}/`)
        || normalizedPath === normalizedPagePath
    })
    .sort((a, b) => a.path.length - b.path.length)

  parentPages.forEach((page, index) => {
    const isCurrentPage = index === parentPages.length - 1

    breadcrumbs.push({
      label: page.title,
      href: isCurrentPage ? undefined : page.path,
    })
  })

  return breadcrumbs
}
