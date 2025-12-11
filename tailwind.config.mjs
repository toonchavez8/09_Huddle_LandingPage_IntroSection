import { defineConfig } from "tailwindcss";
import defaultTheme from "tailwindcss/defaultTheme.js";

export default defineConfig({
	content: ["src/**/*.{astro,html,js,jsx,ts,tsx}"],
	theme: {
		extend: {
			fontFamily: {
				sans: ["Open Sans", ...defaultTheme.fontFamily.sans],
			},
		},
	},
	plugins: [],
});
