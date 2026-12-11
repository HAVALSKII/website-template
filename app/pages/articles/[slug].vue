
<script setup lang="ts">
import { articleCategories } from '~/config/articles'
import { calculateReadingTime } from '~/utils/article-reading-time'

const route = useRoute()
const slug = computed(() => String(route.params.slug))
const publicAssetUrl = usePublicAssetUrl()

const { data: article, error } = await useAsyncData(
  () => `article-${slug.value}`,
  () => queryCollection('articles')
    .path(`/articles/${slug.value}`)
    .first(),
  {
    watch: [slug],
  },
)

if (error.value) {
  throw createError({
    statusCode: 500,
    statusMessage: 'Не удалось загрузить статью',
  })
}

if (!article.value || article.value.draft) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Статья не найдена',
  })
}

const articleData = computed(() => article.value!)
const coverSrc = computed(() => {
  return publicAssetUrl(articleData.value.cover.src)
})

const { data: relatedArticles } = await useAsyncData(
  () => `related-articles-${slug.value}`,
  async () => {
    const relatedSlugs = articleData.value.related ?? []

    if (!relatedSlugs.length) {
      return []
    }

    const articles = await queryCollection('articles')
      .where('draft', '=', false)
      .all()

    return articles
      .filter(item =>
        relatedSlugs.includes(item.path.split('/').pop() ?? '')
        && item.path !== articleData.value.path,
      )
      .slice(0, 3)
      .map(item => {
        const category = articleCategories.find(
          category => category.slug === item.category,
        )

        return {
          id: item.path,
          slug: item.path.split('/').pop() ?? '',
          title: item.title,
          description: item.description ?? '',
          category: category ?? {
            slug: item.category,
            title: item.category,
          },
          cover: item.cover,
          publishedAt: item.publishedAt,
          readingTimeMinutes: calculateReadingTime(item.body),
          author: item.author,
        }
      })
  },
)

const tocLinks = computed(() =>
  articleData.value.body.toc?.links ?? [],
)

const readingTimeMinutes = computed(() =>
  calculateReadingTime(articleData.value.body),
)

const category = computed(() =>
  articleCategories.find(
    item => item.slug === article.value?.category,
  ),
)

const formatDate = (date: string) => {
  return new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(date))
}


const seoTitle = article.value.seo?.title || article.value.title
const seoDescription = article.value.seo?.description
  || article.value.description

const runtimeConfig = useRuntimeConfig()

const siteUrl = String(runtimeConfig.public.siteUrl || '')
  .replace(/\/+$/, '')

const canonicalUrl = computed(() => {
  if (!siteUrl) return undefined

  return `${siteUrl}${route.path}`
})

const absoluteCoverUrl = computed(() => {
  if (!siteUrl || !coverSrc.value) return undefined

  const url = new URL(coverSrc.value, `${new URL(siteUrl).origin}/`)

  return url.toString()
})

const toIsoDate = (date?: string) => {
  if (!date) return undefined

  const timestamp = new Date(date)

  if (Number.isNaN(timestamp.getTime())) {
    return undefined
  }

  return timestamp.toISOString()
}

const publishedAt = toIsoDate(articleData.value.publishedAt)
const updatedAt = toIsoDate(
  article.value.updatedAt || articleData.value.publishedAt,
)

useSeoMeta({
  title: seoTitle,
  description: seoDescription,
  ogTitle: seoTitle,
  ogDescription: seoDescription,
  ogImage: absoluteCoverUrl,
  ogImageAlt: article.value.cover.alt,
  ogType: 'article',
  ogUrl: canonicalUrl,
  twitterCard: 'summary_large_image',
  twitterTitle: seoTitle,
  twitterDescription: seoDescription,
  twitterImage: absoluteCoverUrl,
})

useHead({
  link: computed(() => {
    if (!canonicalUrl.value) return []

    return [
      {
        rel: 'canonical',
        href: canonicalUrl.value,
      },
    ]
  }),

  script: computed(() => {
    if (!canonicalUrl.value) return []

    const schema = {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      '@id': `${canonicalUrl.value}#article`,
      headline: seoTitle,
      description: seoDescription,
      image: absoluteCoverUrl.value
        ? [absoluteCoverUrl.value]
        : undefined,
      datePublished: publishedAt,
      dateModified: updatedAt,
      inLanguage: 'ru-RU',
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': `${canonicalUrl.value}#webpage`,
      },
      isPartOf: {
        '@id': `${siteUrl}/#website`,
      },
      publisher: {
        '@id': `${siteUrl}/#organization`,
      },
      ...(articleData.value.author
        ? {
            author: {
              '@type': 'Person',
              name: articleData.value.author.name,
              ...(articleData.value.author.avatar
                ? {
                    image: new URL(
                        publicAssetUrl(articleData.value.author.avatar),
                        `${new URL(siteUrl).origin}/`,
                    ).toString(),
                  }
                : {}),
            },
          }
        : {}),
      articleSection: category.value?.title || articleData.value.category,
      timeRequired: `PT${readingTimeMinutes.value}M`,
    }

    return [
      {
        type: 'application/ld+json',
        innerHTML: JSON.stringify(schema),
      },
    ]
  }),
})

</script>

<template>
  <main class="article-page">
    <BaseContainer size="xl">
      <article class="article-page__article">
        <header class="article-page__header">
          <NuxtLink
            to="/articles"
            class="article-page__back"
          >
            ← Все статьи
          </NuxtLink>

          <span class="article-page__category">
            {{ category?.title || articleData.category }}
          </span>

          <h1 class="article-page__title">
            {{ articleData.title }}
          </h1>

          <p class="article-page__description">
            {{ articleData.description }}
          </p>

          <div class="article-page__meta">
            <time :datetime="articleData.publishedAt">
              {{ formatDate(articleData.publishedAt) }}
            </time>

            <span>
              {{ readingTimeMinutes }} мин. чтения
            </span>

            <span v-if="articleData.author">
              {{ articleData.author.name }}
            </span>
          </div>
        </header>

        <div class="article-page__cover">
          <img
            :src="coverSrc"
            :alt="articleData.cover.alt"
          >
        </div>

        <div class="article-page__content">
            <ArticleToc :links="tocLinks" />

            <ContentRenderer :value="articleData" />
        </div>
      </article>
      <RelatedArticles
        :articles="relatedArticles ?? []"
        />
    </BaseContainer>
  </main>
</template>

<style lang="scss" scoped>
.article-page {
  padding-block: 40px 80px;

  &__article {
    max-width: 860px;
    margin-inline: auto;
  }

  &__header {
    margin-bottom: 32px;
  }

  &__back {
    display: inline-block;
    margin-bottom: 32px;
    color: var(--color-text-secondary);
    text-decoration: none;

    &:hover {
      color: var(--color-primary);
    }
  }

  &__category {
    display: block;
    margin-bottom: 16px;
    color: var(--color-primary);
    font-size: 14px;
  }

  &__title {
    margin-bottom: 16px;
    font-size: clamp(30px, 5vw, 48px);
    line-height: 1.15;
  }

  &__description {
    margin-bottom: 20px;
    color: var(--color-text-secondary);
    font-size: 18px;
    line-height: 1.6;
  }

  &__meta {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    color: var(--color-text-secondary);
    font-size: 13px;
  }

  &__cover {
    overflow: hidden;
    margin-bottom: 40px;
    border-radius: 16px;
    aspect-ratio: 16 / 9;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  &__content {
    line-height: 1.8;

    :deep(h2) {
      margin-block: 40px 16px;
      font-size: 28px;
      line-height: 1.3;
    }

    :deep(h3) {
      margin-block: 28px 12px;
      font-size: 22px;
      line-height: 1.4;
    }

    :deep(p) {
      margin-bottom: 20px;
    }

    :deep(img) {
      display: block;
      max-width: 100%;
      height: auto;
      margin-block: 28px;
      border-radius: 12px;
    }

    :deep(blockquote) {
      margin-block: 28px;
      padding: 16px 24px;
      border-left: 3px solid var(--color-primary);
      background: var(--color-background);
    }

    :deep(ul),
    :deep(ol) {
      margin-block: 20px;
      padding-left: 24px;
    }

    :deep(li) {
      margin-bottom: 8px;
    }
  }

  @media (max-width: 768px) {
    padding-block: 24px 48px;

    &__header {
      margin-bottom: 24px;
    }

    &__description {
      font-size: 16px;
    }

    &__cover {
      margin-bottom: 28px;
      border-radius: 10px;
    }

    &__content {
      :deep(h2) {
        font-size: 24px;
      }

      :deep(h3) {
        font-size: 20px;
      }
    }
  }
}
</style>
