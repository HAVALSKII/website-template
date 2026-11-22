
export interface SiteNavigationItem {
  label: string
  href: string
  external?: boolean
}

export interface SiteContact {
  phone?: string
  email?: string
  address?: string
}

export interface SiteConfig {
  name: string
  description: string
  logo?: string
  navigation: SiteNavigationItem[]
  contacts: SiteContact
}
