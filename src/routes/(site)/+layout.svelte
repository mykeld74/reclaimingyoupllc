<script lang="ts">
	import Header from '#lib/components/Header.svelte';
	import Footer from '#lib/components/Footer.svelte';
	import { practiceSchema, personSchema, websiteSchema } from '#lib/schema.ts';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	const graph = JSON.stringify([websiteSchema, practiceSchema, personSchema]).replace(
		/</g,
		'\\u003c'
	);
</script>

<svelte:head>
	<!-- JSON-LD from our own typed objects, escaped above. svelte:head can't hold a raw script tag. -->
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html `<script type="application/ld+json">${graph}</script>`}
</svelte:head>

<Header />

<main id="main">
	{@render children()}
</main>

<Footer />
