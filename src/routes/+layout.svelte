<script lang="ts">
	import '#lib/styles/app.css';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href="/favicon.png" sizes="32x32" />
	<link rel="icon" href="/icon-512.png" sizes="512x512" />
	<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
	<meta name="theme-color" content="#24373f" />
</svelte:head>

{@render children()}
