import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    heroImage: z.string().optional(),
    lang: z.enum(['tr', 'en']).default('en'),
    originalUrl: z.string().optional(),
    translation: z.string().optional(), // slug of the same post in the other language
    draft: z.boolean().default(false),
  }),
});

const app = z.object({
  name: z.string(),
  rank: z.number(),
  url: z.string().optional(), // only for apps we may link (Lalami)
  compareUrl: z.string().optional(),
  platforms: z.string(),
  price: z.string(),
  freeTier: z.string(),
  ads: z.string().optional(),
  appId: z.number().optional(),
  livePitch: z.string().optional(),
  lessons: z.string().optional(),
  ai: z.string().optional(),
  key: z.string().optional(), // value for the list's keyLabel column
  facts: z.array(z.object({ label: z.string(), value: z.string() })).optional(),
  bestFor: z.string(),
  verdict: z.string(),
  pros: z.array(z.string()),
  cons: z.array(z.string()),
  notFor: z.string().optional(),
});

const tierlists = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/tier-lists' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().optional(),
    h1: z.string(),
    description: z.string(),
    intro: z.string(),
    category: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date(),
    pricesChecked: z.string(),
    keyLabel: z.string().default('Live pitch'),
    method: z.enum(['tested', 'research']).default('tested'),
    disclosure: z.string().optional(),
    tiers: z.array(z.object({ tier: z.enum(['S', 'A', 'B', 'C']), label: z.string(), apps: z.array(app) })),
    faq: z.array(z.object({ q: z.string(), a: z.string() })),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog, tierlists };
