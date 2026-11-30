<script lang="ts">
	import type { Snippet } from 'svelte';

	type Props = { title: string; updated: string; children: Snippet };
	let { title, updated, children }: Props = $props();
</script>

<header class="hero">
	<div class="container container-narrow">
		<h1>{title}</h1>
		<p class="updated">Last updated: {updated}</p>
	</div>
</header>

<section class="section">
	<div class="container container-narrow rich legal">
		{@render children()}
	</div>
</section>

<style>
	.hero {
		padding-block: var(--space-2xl) var(--space-s);
	}

	.hero h1 {
		font-size: var(--fs-h2);
		margin-bottom: var(--space-2xs);
	}

	.updated {
		font-size: var(--fs-sm);
		color: var(--text-muted);
		margin: 0;
	}

	.section {
		padding-top: var(--space-l);
	}
</style>
