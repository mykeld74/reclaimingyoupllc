<script lang="ts">
	import type { Post } from '#lib/server/db/schema.ts';
	import { formatDate } from '#lib/date.ts';

	type Props = { post: Post; featured?: boolean };
	let { post, featured = false }: Props = $props();

	const date = $derived(post.publishedAt ?? post.createdAt);
</script>

<article class={['card', { featured }]}>
	{#if post.coverImageId}
		<a class="media" href="/blog/{post.slug}" tabindex="-1" aria-hidden="true">
			<img src="/img/{post.coverImageId}" alt="" loading="lazy" decoding="async" />
		</a>
	{/if}
	<div class="body">
		<p class="meta">
			<time datetime={new Date(date).toISOString()}>{formatDate(date)}</time>
		</p>
		<h3>
			<a href="/blog/{post.slug}">{post.title}</a>
		</h3>
		{#if post.excerpt}
			<p class="excerpt">{post.excerpt}</p>
		{/if}
		<span class="more" aria-hidden="true">Read more →</span>
	</div>
</article>

<style>
	.card {
		display: flex;
		flex-direction: column;
		padding: 0;
		overflow: hidden;
		transition:
			border-color 0.2s var(--ease),
			box-shadow 0.2s var(--ease),
			transform 0.2s var(--ease);
	}

	.card:hover {
		border-color: var(--seafoam);
		box-shadow: var(--shadow-m);
		transform: translateY(-2px);
	}

	.media {
		display: block;
		aspect-ratio: 16 / 9;
		background: var(--bg-sunken);
		overflow: hidden;
	}

	.media img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: scale 0.4s var(--ease);
	}

	.card:hover .media img {
		scale: 1.03;
	}

	.body {
		display: flex;
		flex-direction: column;
		flex: 1;
		padding: var(--space-m);
	}

	.meta {
		font-size: var(--fs-xs);
		letter-spacing: 0.04em;
		text-transform: uppercase;
		color: var(--text-muted);
		margin: 0 0 var(--space-2xs);
	}

	h3 {
		font-size: var(--fs-h4);
		margin: 0 0 var(--space-2xs);
	}

	h3 a {
		color: inherit;
		text-decoration: none;
	}

	/* Let the whole card be the click target without nesting interactive elements. */
	h3 a::after {
		content: '';
		position: absolute;
		inset: 0;
	}

	.card {
		position: relative;
	}

	h3 a:hover {
		color: var(--tidepool);
	}

	.excerpt {
		font-size: var(--fs-sm);
		color: var(--text-muted);
		margin: 0 0 var(--space-m);
	}

	.more {
		margin-top: auto;
		font-size: var(--fs-sm);
		font-weight: 500;
		color: var(--tidepool);
	}

	/* ---- Featured variant: side-by-side on wide screens ---- */

	@media (min-width: 52rem) {
		.featured {
			flex-direction: row;
		}

		.featured .media {
			flex: 0 0 48%;
			aspect-ratio: auto;
		}

		.featured .body {
			padding: var(--space-xl);
			justify-content: center;
		}

		.featured h3 {
			font-size: var(--fs-h3);
		}

		.featured .excerpt {
			font-size: var(--fs-base);
		}
	}
</style>
