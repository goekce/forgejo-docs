// astro.config.mjs
import { defineConfig } from 'astro/config';
import rehypeMermaid from 'rehype-mermaid';

export default defineConfig({
	markdown: {
		rehypePlugins: [rehypeMermaid],
	},
});
