<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import CtaBand from '#lib/components/CtaBand.svelte';
	import PostCard from '#lib/components/PostCard.svelte';
	import { site } from '#lib/site.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const [featured, ...rest] = $derived(data.posts);
</script>

<Seo
	title="Blog | Anxiety, Trauma &amp; EMDR | Janel Beidel, LCSW"
	description="Writing from Janel Beidel, LCSW on high-functioning anxiety, trauma, EMDR and nervous system regulation — and what it takes to stop performing."
/>

<header class="hero">
	<div class="container">
		<p class="eyebrow">The blog</p>
		<h1>Things worth saying out loud</h1>
		<p class="lead">
			Notes on anxiety, trauma, and the survival patterns that got you this far — written the way
			I'd say them in the room.
		</p>
	</div>
</header>

<section class="section">
	<div class="container">
		{#if data.posts.length === 0}
			<div class="empty card">
				<h2>Nothing published yet</h2>
				<p>
					Janel is writing. In the meantime, have a look at <a href="/publications">
						where she's appeared elsewhere
					</a>, or
					<a href={site.booking.consultUrl} target="_blank" rel="noopener noreferrer">
						book a free consult
					</a>.
				</p>
			</div>
		{:else}
			<ul class="list reveal-stagger">
				<li class="wide"><PostCard post={featured} featured /></li>
				{#each rest as post (post.id)}
					<li><PostCard {post} /></li>
				{/each}
			</ul>
		{/if}
	</div>
</section>

<CtaBand />

<style>
	.hero {
		padding-block: var(--space-2xl) var(--space-xl);
		background:
			radial-gradient(48rem 28rem at 70% -20%, rgb(201 224 224 / 0.45), transparent 62%), var(--bg);
	}

	.hero .lead {
		max-width: var(--measure);
		margin-bottom: 0;
	}

	.list {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: var(--space-m);
	}

	@media (min-width: 52rem) {
		.list {
			grid-template-columns: repeat(3, 1fr);
		}

		.wide {
			grid-column: 1 / -1;
		}
	}

	.empty {
		text-align: center;
		max-width: 46ch;
		margin-inline: auto;
	}

	.empty h2 {
		font-size: var(--fs-h4);
	}

	.empty p {
		margin-bottom: 0;
		color: var(--text-muted);
	}
</style>
