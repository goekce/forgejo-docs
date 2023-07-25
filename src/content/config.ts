// Import utilities from `astro:content`
import { z, defineCollection } from 'astro:content';

// Define a `type` and `schema` for each collection
const blogCollection = defineCollection({
	type: 'content',
	schema: z.object({
		title: z.string(),
		publishDate: z.date(),
		excerpt: z.string(),
		author: z.string().optional(),
		tags: z.array(z.string()),
	}),
});

// Export a single `collections` object to register your collection(s)
export const collections = {
	blog: blogCollection,
};
