export interface ArticleCategory {
  slug: string
  title: string
}

export interface ArticleAuthor {
  name: string
  avatar?: string
}

export interface ArticleCover {
  src: string
  alt: string
}

export interface ArticleSeo {
  title?: string
  description?: string
}

export interface ArticlePreview {
  id: string
  slug: string
  title: string
  description: string
  category: ArticleCategory
  cover: ArticleCover
  publishedAt: string
  readingTimeMinutes: number
  author?: ArticleAuthor
}

export interface Article extends ArticlePreview {
  updatedAt?: string
  content: unknown
  seo: ArticleSeo
  related: string[]
}