import rss from '@astrojs/rss';

export async function getStaticPaths({}) {
	const allPosts: { frontmatter: { title: string; url: string; tags?: string[] } }[] = Object.values(
		import.meta.glob('../*.md', { eager: true })
	);

	const reduced = allPosts.reduce((acc, post) => {
		if (!post.frontmatter.tags) {
			return acc;
		}
		post.frontmatter.tags.forEach((tag: string) => {
			const arr = acc.get(tag) || [];
			arr.push(post);
			acc.set(tag, arr);
		});
		return acc;
	}, new Map<string, Record<string, any>[]>());

	return Array.from(reduced, (item) => {
		return { params: { tag: item[0] }, props: { posts: item[1] } };
	});
}

export const get = ({
	params,
	props,
}: {
	params: { tag: string };
	props: { posts: { url: string; frontmatter: { title: string; pubDate: Date } }[] };
}) => {
	return rss({
		// `<title>` field in output xml
		title: 'Forgejo ' + params.tag,
		// `<description>` field in output xml
		description: 'News from Forgejo tagged ' + params.tag,
		// base URL for RSS <item> links
		// SITE will use "site" from your project's astro.config.
		site: import.meta.env.SITE,
		// list of `<item>`s in output xml
		// simple example: generate items for every md file in /src/pages
		// see "Generating items" section for required frontmatter and advanced use cases
		items: props.posts.map((post) => ({
			link: post.url,
			title: post.frontmatter.title,
			pubDate: post.frontmatter.pubDate,
		})),
		// (optional) inject custom xml
		customData: `<language>en-us</language>`,

		stylesheet: import.meta.env.BASE_URL + 'pretty-feed-v3.xsl',
	});
};
