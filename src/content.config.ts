import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

const thoughts = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/thoughts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.string().regex(/^\d{4}\.\d{2}\.\d{2}$/),
  }),
})

export const collections = { thoughts }
