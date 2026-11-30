<script lang="ts">
	import { page } from '$app/state';
	import { site } from '#lib/site.ts';

	type Props = {
		title: string;
		description?: string;
		/** Absolute or root-relative URL for the social card. */
		image?: string;
		/** `article` for blog posts, `website` otherwise. */
		type?: 'website' | 'article';
		publishedTime?: string;
		modifiedTime?: string;
		noindex?: boolean;
		/** Extra JSON-LD, merged alongside the site-wide graph. */
		schema?: Record<string, unknown> | Record<string, unknown>[];
	};

	let {
		title,
		description = site.description,
		image = '/og-default.png',
		type = 'website',
		publishedTime,
		modifiedTime,
		noindex = false,
		schema
	}: Props = $props();

	// Home gets the brand as the whole title; everything else is suffixed.
	const fullTitle = $derived(
		page.url.pathname === '/' ? title : `${title} | ${site.therapist.fullTitle}`
	);
	const canonical = $derived(new URL(page.url.pathname, site.url).href);
	const ogImage = $derived(new URL(image, site.url).href);
	const extra = $derived(schema ? (Array.isArray(schema) ? schema : [schema]) : []);
</script>

<svelte:head>
	<title>{fullTitle}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={canonical} />
	{#if noindex}
		<meta name="robots" content="noindex, nofollow" />
	{/if}

	<meta property="og:site_name" content={site.name} />
	<meta property="og:type" content={type} />
	<meta property="og:title" content={fullTitle} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonical} />
	<meta property="og:image" content={ogImage} />
	{#if publishedTime}
		<meta property="article:published_time" content={publishedTime} />
	{/if}
	{#if modifiedTime}
		<meta property="article:modified_time" content={modifiedTime} />
	{/if}

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={fullTitle} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={ogImage} />

	{#each extra as node, i (i)}
		<!-- JSON-LD from our own page data, serialised with `<` escaped so it can't close the tag. -->
		<!-- eslint-disable-next-line svelte/no-at-html-tags -->
		{@html `<script type="application/ld+json">${JSON.stringify(node).replace(/</g, '\\u003c')}</script>`}
	{/each}
</svelte:head>
