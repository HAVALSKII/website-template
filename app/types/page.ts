
/**
 * Типы страниц
 */
export type PageType = 'landing' | 'corporate' | 'service'

/**
 * SEO-настройки страницы
 */
export interface PageSeo {
  title: string
  description: string
  ogImage?: string
  noIndex?: boolean
}

/**
 * Общие свойства секций
 */
export interface BaseSection {
  id: string
}

/**
 * Hero
 */
export interface HeroSectionConfig extends BaseSection {
  type: 'hero'
  variant: 'split' | 'centered' | 'fullscreen'
  title: string
  description?: string
  image?: string
  button?: {
    label: string
    href: string
  }
}

/**
 * About
 */
export interface AboutSectionConfig extends BaseSection {
  type: 'about'
  title: string
  description: string
  image?: string
  variant?: 'default' | 'reverse'
}

/**
 * Services
 */
export interface ServiceItem {
  id: string
  title: string
  description: string
  image?: string
  href?: string
}

export interface ServicesSectionConfig extends BaseSection {
  type: 'services'
  title: string
  description?: string
  variant: 'grid' | 'list'
  items: ServiceItem[]
}

/**
 * FAQ
 */
export interface FaqItem {
  id: string
  question: string
  answer: string
}

export interface FaqSectionConfig extends BaseSection {
  type: 'faq'
  title: string
  items: FaqItem[]
}

/**
 * Contacts
 */
export interface ContactsSectionConfig extends BaseSection {
  type: 'contacts'
  title: string
  description?: string
  showForm?: boolean
  showMap?: boolean
}

/**
 * Объединённый тип всех секций
 */
export type PageSection =
  | HeroSectionConfig
  | AboutSectionConfig
  | ServicesSectionConfig
  | FaqSectionConfig
  | ContactsSectionConfig

/**
 * Конфигурация страницы
 */
export interface PageConfig {
  path: string
  type: PageType
  title: string
  seo: PageSeo
  sections: PageSection[]
}
