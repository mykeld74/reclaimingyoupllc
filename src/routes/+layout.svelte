<script lang="ts">
	import '#lib/styles/app.css';
	import { onNavigate } from '$app/navigation';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	/**
	 * Cross-fade between pages using the View Transitions API.
	 *
	 * The browser snapshots the old page, SvelteKit swaps in the new one, and
	 * the browser animates between the two — so there's no flash of empty page
	 * on a slow load. Browsers without the API skip this entirely and navigate
	 * as before; the styling lives behind `@supports` in app.css.
	 *
	 * The promise dance is required: `startViewTransition` needs the DOM update
	 * to happen inside its callback, so we resolve the outer promise to let
	 * SvelteKit proceed, then wait for it to finish before the snapshot is
	 * released.
	 */
	onNavigate((navigation) => {
		if (!document.startViewTransition) return;

		return new Promise((resolve) => {
			document.startViewTransition(async () => {
				resolve();
				await navigation.complete;
			});
		});
	});
</script>

<svelte:head>
	<link rel="icon" href="/favicon.png" sizes="32x32" />
	<link rel="icon" href="/icon-512.png" sizes="512x512" />
	<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
	<meta name="theme-color" content="#24373f" />
</svelte:head>

{@render children()}
