import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	site:"https://forgejo.org",
	base:"/docs/next",
	integrations: [
		starlight({
			editLink:{
				baseUrl:"https://codeberg.org/forgejo/docs/src/branch/next/",
			},
			logo:{
				src: "./src/assets/favicon.svg",
			},
			title: 'Forgejo docs - next',
			social: {
				codeberg: 'https://codeberg.org/forgejo/forgejo',
				mastodon: "https://floss.social/@forgejo",
				matrix: "https://matrix.to/#/#forgejo:matrix.org",
				rss:"https://forgejo.org/rss.xml",
			},
			sidebar: [
				{
					label: 'Administrator Guide',
					autogenerate: { directory: 'admin' },
					collapsed: true,
				},
				{
					label: 'User Guide',
					autogenerate: { directory: 'user' },
					collapsed: true,
				},
				{					
					label: 'Developer Guide',
					autogenerate: { directory: 'developer' },
					collapsed: true,
				},
			],
		}),
	],
});
