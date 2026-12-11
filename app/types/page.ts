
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
  ogImageAlt?: string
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
 * Gallery
 */
export interface GalleryItem {
  id: string
  image: string
  alt: string
  caption?: string
}

export interface GallerySectionConfig extends BaseSection {
  type: 'gallery'
  title: string
  description?: string
  items: GalleryItem[]
}


/**
 * Reviews
 */
export interface ReviewItem {
  id: string
  name: string
  date?: string
  rating: number
  text: string
  source?: string
}

export interface ReviewsSectionConfig extends BaseSection {
  type: 'reviews'
  title: string
  description?: string
  items: ReviewItem[]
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
 * Конфигурация страницы
 */
export interface PageConfig {
  path: string
  type: PageType
  title: string
  seo: PageSeo
  sections: PageSection[]
}


/**
 * Advantages
 */
export interface AdvantageItem {
  id: string
  icon?: string
  title: string
  description: string
}

export interface AdvantagesSectionConfig extends BaseSection {
  type: 'advantages'
  title: string
  description?: string
  items: AdvantageItem[]
}

/**
 * Process
 */
export interface ProcessItem {
  id: string
  title: string
  description: string
}

export interface ProcessSectionConfig extends BaseSection {
  type: 'process'
  title: string
  description?: string
  items: ProcessItem[]
}


/**
 * Stats
 */
export interface StatItem {
  id: string
  value: string
  label: string
  description?: string
}

export interface StatsSectionConfig extends BaseSection {
  type: 'stats'
  title?: string
  description?: string
  items: StatItem[]
}


/**
 * CTA
 */
export interface CtaButton {
  label: string
  href: string
}

export interface CtaSectionConfig extends BaseSection {
  type: 'cta'
  title: string
  description?: string
  variant?: 'light' | 'dark'
  align?: 'left' | 'center'
  button: CtaButton
  secondaryButton?: CtaButton
}

/**
 * Articles
 */
export interface ArticlesSectionConfig extends BaseSection {
  type: 'articles'
  title: string
  description?: string
  limit?: number
  showAllLink?: boolean
}

/**
 * Объединённый тип всех секций
 */
export type PageSection =
  | HeroSectionConfig
  | AboutSectionConfig
  | ServicesSectionConfig
  | FaqSectionConfig
  | GallerySectionConfig
  | ReviewsSectionConfig
  | AdvantagesSectionConfig
  | ProcessSectionConfig
  | StatsSectionConfig
  | CtaSectionConfig
  | ContactsSectionConfig
  | ArticlesSectionConfig

