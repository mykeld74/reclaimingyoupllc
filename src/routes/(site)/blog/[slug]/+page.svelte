<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import CtaBand from '#lib/components/CtaBand.svelte';
	import PostCard from '#lib/components/PostCard.svelte';
	import { site } from '#lib/site.ts';
	import { formatDate } from '#lib/date.ts';
	import { breadcrumbSchema } from '#lib/schema.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const post = $derived(data.post);
	const published = $derived(post.publishedAt ?? post.createdAt);

	const articleSchema = $derived({
		'@context': 'https://schema.org',
		'@type': 'BlogPosting',
		headline: post.title,
		description: post.excerpt,
		datePublished: new Date(published).toISOString(),
		dateModified: new Date(post.updatedAt).toISOString(),
		author: { '@id': `${site.url}/#janel` },
		publisher: { '@id': `${site.url}/#practice` },
		mainEntityOfPage: `${site.url}/blog/${post.slug}`,
		...(post.coverImageId ? { image: `${site.url}/img/${post.coverImageId}` } : {})
	});

	const crumbs = $derived(
		breadcrumbSchema([
			{ name: 'Home', href: '/' },
			{ name: 'Blog', href: '/blog' },
			{ name: post.title, href: `/blog/${post.slug}` }
		])
	);
</script>

<Seo
	title={post.metaTitle || post.title}
	description={post.metaDescription || post.excerpt}
	image={post.coverImageId ? `/img/${post.coverImageId}` : '/og-default.png'}
	type="article"
	publishedTime={new Date(published).toISOString()}
	modifiedTime={new Date(post.updatedAt).toISOString()}
	schema={[articleSchema, crumbs]}
/>

<!-- Scroll progress for long reads. Purely decorative, and absent entirely
     when the browser lacks scroll timelines or the reader prefers less motion. -->
<div class="read-progress" aria-hidden="true"></div>

<article>
	<header class="hero">
		<div class="container container-narrow">
			<nav class="crumbs" aria-label="Breadcrumb">
				<a href="/blog">Blog</a>
			</nav>
			<h1>{post.title}</h1>
			<p class="meta">
				<time datetime={new Date(published).toISOString()}>{formatDate(published)}</time>
				<span aria-hidden="true">·</span>
				<span>{data.minutes} min read</span>
				<span aria-hidden="true">·</span>
				<span>{site.therapist.fullTitle}</span>
			</p>
		</div>
	</header>

	{#if post.coverImageId}
		<div class="container container-narrow">
			<img
				class="cover"
				src="/img/{post.coverImageId}"
				alt={post.coverAlt}
				fetchpriority="high"
				decoding="async"
			/>
		</div>
	{/if}

	<div class="container container-narrow">
		<div class="rich body">
			<!-- Post bodies are markdown written by the signed-in therapist. /admin has no
			     public sign-up, so this is first-party content, never visitor input. -->
			<!-- eslint-disable-next-line svelte/no-at-html-tags -->
			{@html data.html}
		</div>

		<footer class="post-footer">
			<p class="byline">
				Written by <a href="/about">{site.therapist.fullTitle}</a>, {site.therapist.certification},
				in Wheat Ridge, Colorado.
			</p>
			<p class="disclaimer">
				This post is for information and education. It isn't therapy, and reading it doesn't create
				a therapist–client relationship. If you're in crisis, call or text 988.
			</p>
		</footer>
	</div>
</article>

{#if data.related.length > 0}
	<section class="section related">
		<div class="container">
			<h2 class="reveal">Keep reading</h2>
			<ul class="reveal-stagger">
				{#each data.related as item (item.id)}
					<li><PostCard post={item} /></li>
				{/each}
			</ul>
		</div>
	</section>
{/if}

<CtaBand />

<style>
	.hero {
		padding-block: var(--space-2xl) var(--space-l);
	}

	.crumbs {
		font-size: var(--fs-xs);
		letter-spacing: 0.04em;
		text-transform: uppercase;
		margin-bottom: var(--space-s);
	}

	.crumbs a {
		color: var(--accent-warm);
		text-decoration: none;
	}

	.crumbs a:hover {
		text-decoration: underline;
	}

	.hero h1 {
		font-size: var(--fs-h2);
		margin-bottom: var(--space-s);
	}

	.meta {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-2xs);
		font-size: var(--fs-sm);
		color: var(--text-muted);
		margin: 0;
	}

	.cover {
		width: 100%;
		aspect-ratio: 16 / 9;
		object-fit: cover;
		border-radius: var(--radius-l);
		margin-bottom: var(--space-xl);
	}

	.body {
		padding-bottom: var(--space-xl);
	}

	.post-footer {
		padding-block: var(--space-l) var(--space-2xl);
		border-top: 1px solid var(--border);
	}

	.byline {
		font-size: var(--fs-sm);
		margin-bottom: var(--space-2xs);
	}

	.disclaimer {
		font-size: var(--fs-xs);
		color: var(--text-muted);
		margin: 0;
		max-width: var(--measure);
	}

	.related {
		background: var(--bg-sunken);
	}

	.related h2 {
		font-size: var(--fs-h3);
		margin-bottom: var(--space-l);
	}

	.related ul {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: var(--space-m);
	}

	@media (min-width: 48rem) {
		.related ul {
			grid-template-columns: repeat(2, 1fr);
		}
	}
</style>
