import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blogCollection = defineCollection({
  // The base is now simply "./src/blog"
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/blog" }),
  schema: ({ image }) => z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    category: z.enum(['ML & Tech', 'Travel']).optional(),
    cover: image().optional(), 
    coverAlt: z.string().optional(),
  })
});

export const collections = {
  blog: blogCollection,
};