<script lang="ts">
	import { site } from '#lib/site.ts';
	import { formatDateShort } from '#lib/date.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	type Status = { label: string; tone: 'live' | 'scheduled' | 'draft' };

	function statusOf(post: (typeof data.posts)[number]): Status {
		if (!post.published) return { label: 'Draft', tone: 'draft' };
		if (post.publishedAt && new Date(post.publishedAt) > new Date()) {
			return { label: 'Scheduled', tone: 'scheduled' };
		}
		return { label: 'Live', tone: 'live' };
	}

	const counts = $derived({
		live: data.posts.filter((p) => statusOf(p).tone === 'live').length,
		scheduled: data.posts.filter((p) => statusOf(p).tone === 'scheduled').length,
		draft: data.posts.filter((p) => statusOf(p).tone === 'draft').length
	});
</script>

<svelte:head>
	<title>Posts | {site.name}</title>
</svelte:head>

<div class="wrap">
	<header class="head">
		<div>
			<h1>Posts</h1>
			{#if data.posts.length > 0}
				<p class="counts">
					{counts.live} live · {counts.scheduled} scheduled · {counts.draft} draft
				</p>
			{/if}
		</div>
		<a class="btn btn-primary" href="/admin/posts/new">Write a post</a>
	</header>

	{#if data.posts.length === 0}
		<div class="empty">
			<h2>No posts yet</h2>
			<p>
				Write the first one. You can save it as a draft and keep working on it — nothing appears on
				the site until you publish it.
			</p>
			<a class="btn btn-primary" href="/admin/posts/new">Write a post</a>
		</div>
	{:else}
		<ul class="list">
			{#each data.posts as post (post.id)}
				{@const status = statusOf(post)}
				<li>
					<a class="row" href="/admin/posts/{post.id}">
						<span class="thumb" aria-hidden="true">
							{#if post.coverImageId}
								<img src="/img/{post.coverImageId}" alt="" loading="lazy" />
							{/if}
						</span>

						<span class="main">
							<span class="title">{post.title || 'Untitled'}</span>
							<span class="slug">/blog/{post.slug}</span>
						</span>

						<span class={['status', status.tone]}>{status.label}</span>

						<span class="dates">
							{#if post.published && post.publishedAt}
								{formatDateShort(post.publishedAt)}
							{:else}
								<span class="dim">Edited {formatDateShort(post.updatedAt)}</span>
							{/if}
						</span>
					</a>

					{#if statusOf(post).tone === 'live'}
						<a class="peek" href="/blog/{post.slug}" target="_blank" rel="noopener">View ↗</a>
					{/if}
				</li>
			{/each}
		</ul>
	{/if}
</div>

<style>
	.wrap {
		max-width: 62rem;
		margin-inline: auto;
		padding: var(--space-xl) var(--space-m) var(--space-2xl);
	}

	.head {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-m);
		margin-bottom: var(--space-l);
	}

	h1 {
		font-size: var(--fs-h3);
		margin: 0;
	}

	.counts {
		margin: var(--space-3xs) 0 0;
		font-size: var(--fs-sm);
		color: var(--text-muted);
	}

	.empty {
		padding: var(--space-2xl) var(--space-l);
		background: var(--bg-raised);
		border: 1px dashed var(--border-strong);
		border-radius: var(--radius-l);
		text-align: center;
	}

	.empty h2 {
		font-size: var(--fs-h4);
		margin-bottom: var(--space-2xs);
	}

	.empty p {
		max-width: 46ch;
		margin-inline: auto;
		margin-bottom: var(--space-l);
		color: var(--text-muted);
	}

	.list {
		list-style: none;
		margin: 0;
		padding: 0;
		background: var(--bg-raised);
		border: 1px solid var(--border);
		border-radius: var(--radius-l);
		overflow: hidden;
	}

	.list li {
		position: relative;
		border-bottom: 1px solid var(--border);
	}

	.list li:last-child {
		border-bottom: 0;
	}

	.row {
		display: grid;
		grid-template-columns: 64px 1fr auto;
		align-items: center;
		gap: var(--space-s);
		padding: var(--space-s) var(--space-m);
		text-decoration: none;
		color: inherit;
		transition: background-color 0.15s var(--ease);
	}

	.row:hover {
		background: var(--bg-sunken);
	}

	@media (min-width: 48rem) {
		.row {
			grid-template-columns: 64px 1fr 7rem 9rem;
			padding-right: 5.5rem;
		}
	}

	.thumb {
		display: block;
		width: 64px;
		aspect-ratio: 4 / 3;
		border-radius: var(--radius-s);
		background: var(--bg-sunken);
		border: 1px solid var(--border);
		overflow: hidden;
	}

	.thumb img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.main {
		display: grid;
		gap: 2px;
		min-width: 0;
	}

	.title {
		font-family: var(--font-display);
		font-size: var(--fs-h4);
		line-height: 1.25;
		color: var(--everteal);
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.slug {
		font-size: var(--fs-xs);
		color: var(--text-muted);
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.status {
		justify-self: start;
		padding: 0.25em 0.75em;
		border-radius: var(--radius-pill);
		font-size: var(--fs-xs);
		font-weight: 500;
		letter-spacing: 0.03em;
	}

	.status.live {
		background: var(--sea-glass);
		color: #1c4a4c;
	}

	.status.scheduled {
		background: #f0e2cd;
		color: #5c3a26;
	}

	.status.draft {
		background: var(--driftwood);
		color: var(--pine-ink);
	}

	.dates {
		display: none;
		font-size: var(--fs-xs);
		color: var(--text-muted);
	}

	@media (min-width: 48rem) {
		.dates {
			display: block;
		}
	}

	.dim {
		opacity: 0.8;
	}

	.peek {
		position: absolute;
		right: var(--space-m);
		top: 50%;
		translate: 0 -50%;
		font-size: var(--fs-xs);
		color: var(--tidepool);
		text-decoration: none;
		display: none;
	}

	@media (min-width: 48rem) {
		.peek {
			display: block;
		}
	}

	.peek:hover {
		text-decoration: underline;
	}
</style>
