
import type { ArticlePreview } from '~/types/article'
import { articleCategories } from '~/config/articles'
import { calculateReadingTime } from '~/utils/article-reading-time'

export const useArticles = async (limit?: number) => {
  const { data, error, pending } = await useAsyncData(
    `articles-${limit ?? 'all'}`,
    () => {
      const query = queryCollection('articles')
        .where('draft', '=', false)
        .order('publishedAt', 'DESC')

      return limit
        ? query.limit(limit).all()
        : query.all()
    },
  )

  if (error.value) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Не удалось загрузить статьи',
    })
  }

  const articles = computed<ArticlePreview[]>(() =>
    (data.value ?? []).map((article) => {
      const category = articleCategories.find(
        item => item.slug === article.category,
      )

      return {
        id: article.path,
        slug: article.path.split('/').pop() ?? '',
        title: article.title,
        description: article.description ?? '',
        category: category ?? {
          slug: article.category,
          title: article.category,
        },
        cover: article.cover,
        publishedAt: article.publishedAt,
        readingTimeMinutes: calculateReadingTime(article.body),
        author: article.author,
      }
    }),
  )

  return {
    articles,
    pending,
  }
}
