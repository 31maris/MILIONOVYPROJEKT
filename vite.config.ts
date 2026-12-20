import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		sveltekit({
			compilerOptions: {
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			// Vše se předgeneruje do HTML; 200.html obslouží nabídky přidané uživatelem.
			adapter: adapter({ fallback: '200.html' })
		})
	]
});
