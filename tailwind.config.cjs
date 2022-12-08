const defaultTheme = require('tailwindcss/defaultTheme');
const colors = require('tailwindcss/colors');

module.exports = {
	content: ['./src/**/*.{astro,html,js,jsx,md,svelte,ts,tsx,vue}'],
	theme: {
		extend: {
			colors: {
				primary: colors.orange,
				secondary: colors.yellow,
				steel: {
					100: '#D2E0F0',
					200: '#AEBED0',
					300: '#8C9DAF',
					400: '#6D7D8F',
					500: '#515F70',
					600: '#374351',
					700: '#242E38',
					800: '#171e26',
					900: '#10161D',
				},
			},
			fontFamily: {
				sans: ["'InterVariable'", ...defaultTheme.fontFamily.sans],
			},
		},
	},
	plugins: [require('@tailwindcss/typography')],
	darkMode: 'class',
};
