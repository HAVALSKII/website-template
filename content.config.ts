
import {
  defineCollection,
  defineContentConfig,
  z,
} from '@nuxt/content'

export default defineContentConfig({
  collections: {
    articles: defineCollection({
      type: 'page',
      source: 'articles/*.md',

      schema: z.object({
        category: z.string(),

        cover: z.object({
          src: z.string(),
          alt: z.string(),
        }),

        publishedAt: z.string(),
        updatedAt: z.string().optional(),

        author: z.object({
          name: z.string(),
          avatar: z.string().optional(),
        }).optional(),

        related: z.array(z.string()).default([]),

        seo: z.object({
          title: z.string().optional(),
          description: z.string().optional(),
        }).optional(),

        draft: z.boolean().default(false),
      }),
    }),
  },
})
