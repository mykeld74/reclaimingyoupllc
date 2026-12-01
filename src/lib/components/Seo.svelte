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

	/**
	 * Append the practice name, but only when it adds something and fits.
	 *
	 * Search results truncate around 60 characters, so the suffix is a cost as
	 * well as a benefit. Two rules keep titles inside that budget without each
	 * page having to think about it:
	 *
	 *   - skip it if the title already names Janel or the practice, which
	 *     otherwise produced "About Janel Beidel, LCSW | Janel Beidel, LCSW";
	 *   - skip it if adding it would push the title past the limit, since a
	 *     truncated keyword helps nobody.
	 */
	const TITLE_LIMIT = 60;

	const fullTitle = $derived.by(() => {
		const lower = title.toLowerCase();
		const carriesBrand =
			lower.includes(site.therapist.name.toLowerCase()) || lower.includes(site.name.toLowerCase());
		if (carriesBrand) return title;

		const suffixed = `${title} | ${site.therapist.fullTitle}`;
		return suffixed.length <= TITLE_LIMIT ? suffixed : title;
	});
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
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content={description} />
	<meta property="og:locale" content="en_US" />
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
