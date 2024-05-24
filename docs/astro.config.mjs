// astro.config.mjs
import { defineConfig } from 'astro/config';
import remarkRehype from 'remark-rehype';
import rehypeMermaid from 'rehype-mermaid';

export default defineConfig({
	markdown: {
		remarkPlugins: [remarkRehype, rehypeMermaid],
	},
});
