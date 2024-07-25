import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightImageZoom from 'starlight-image-zoom';

import tailwind from "@astrojs/tailwind";

// https://astro.build/config
export default defineConfig({
  site: "https://forgejo.org",
  base: "/docs/next",
  integrations: [starlight({
    editLink: {
      baseUrl: "https://codeberg.org/forgejo/docs/src/branch/next/"
    },
    logo: {
      src: "./src/assets/favicon.svg"
    },
    title: 'Forgejo Docs - next',
    social: {
      codeberg: 'https://codeberg.org/forgejo/forgejo',
      mastodon: "https://floss.social/@forgejo",
      matrix: "https://matrix.to/#/#forgejo:matrix.org",
      rss: "https://forgejo.org/rss.xml"
    },
		customCss:[
			"./src/assets/styles/base.css",
		],
    sidebar: [{
      label: 'Administrator Guide',
      autogenerate: {
        directory: 'admin'
      },
      collapsed: true
    }, {
      label: 'User Guide',
      autogenerate: {
        directory: 'user'
      },
      collapsed: true
    }, {
      label: 'Developer Guide',
      autogenerate: {
        directory: 'developer'
      },
      collapsed: true
    }],
    plugins: [starlightImageZoom()]
  }), tailwind()]
});
