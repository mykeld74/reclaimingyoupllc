import prettier from 'eslint-config-prettier';
import path from 'node:path';
import js from '@eslint/js';
import svelte from 'eslint-plugin-svelte';
import { defineConfig, includeIgnoreFile } from 'eslint/config';
import globals from 'globals';
import ts from 'typescript-eslint';

const gitignorePath = path.resolve(import.meta.dirname, '.gitignore');

export default defineConfig(
	includeIgnoreFile(gitignorePath),
	js.configs.recommended,
	ts.configs.recommendedTypeChecked,
	svelte.configs.recommended,
	prettier,
	svelte.configs.prettier,
	{
		languageOptions: {
			parserOptions: { projectService: true },
			globals: { ...globals.browser, ...globals.node }
		},
		rules: {
			// typescript-eslint strongly recommend that you do not use the no-undef lint rule on TypeScript projects.
			// see: https://typescript-eslint.io/troubleshooting/faqs/eslint/#i-get-errors-from-the-no-undef-rule-about-global-variables-not-being-defined-even-though-there-are-no-typescript-errors
			'no-undef': 'off'
		}
	},
	{
		files: ['**/*.svelte', '**/*.svelte.ts', '**/*.svelte.js'],
		languageOptions: {
			parserOptions: {
				projectService: true,
				extraFileExtensions: ['.svelte'],
				parser: ts.parser
			}
		}
	},
	{
		rules: {
			/**
			 * `resolve()` exists to prefix links when an app is served from a
			 * sub-path. This site is served from the root of its own domain, so
			 * every internal href is already correct, and wrapping ~70 of them
			 * would add noise without changing a single rendered URL.
			 *
			 * Turn this back on if the site ever moves under a base path.
			 */
			'svelte/no-navigation-without-resolve': 'off'
		}
	},
	{
		/**
		 * A standalone Node script, deliberately outside the SvelteKit tsconfig
		 * so it can run with plain `node` and no build step.
		 */
		files: ['scripts/**/*.js'],
		...ts.configs.disableTypeChecked,
		languageOptions: {
			parserOptions: { projectService: false, project: false },
			globals: { ...globals.node }
		}
	}
);
