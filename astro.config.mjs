import { defineConfig } from 'astro/config';

import tailwind from '@astrojs/tailwind';

// https://astro.build/config
export default defineConfig({
	// site: 'https://oliverpool.srht.site', //TODO: Needed for sitemap and canonical URLs final build,
	base: '/',
	trailingSlash: 'always',
	integrations: [
		tailwind({
			config: {
				applyBaseStyles: false,
			},
		}),
	],
});
