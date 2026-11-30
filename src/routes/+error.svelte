<script lang="ts">
	import { page } from '$app/state';
	import { site, mailto } from '#lib/site.ts';
	import logo from '#lib/assets/logo-full.png?enhanced';

	const isMissing = $derived(page.status === 404);
</script>

<svelte:head>
	<title>{isMissing ? 'Page not found' : 'Something went wrong'} | {site.name}</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<div class="wrap">
	<a class="logo" href="/" aria-label="{site.name} — home">
		<enhanced:img src={logo} alt={site.name} width="200" sizes="200px" />
	</a>

	<p class="code">{page.status}</p>
	<h1>{isMissing ? 'This page isn’t here.' : 'Something went wrong.'}</h1>

	<p class="lead">
		{#if isMissing}
			The page may have moved, or the link might have a typo in it. Here's the way back.
		{:else}
			{page.error?.message ?? 'An unexpected error occurred.'} Try again in a moment, or get in touch
			directly.
		{/if}
	</p>

	<nav class="links" aria-label="Site">
		<a href="/">Home</a>
		<a href="/services">Services</a>
		<a href="/about">About Janel</a>
		<a href="/blog">Blog</a>
		<a href="/contact">Contact</a>
	</nav>

	<p class="help">
		Need to reach someone? Call <a href={site.contact.phoneHref}>{site.contact.phone}</a> or
		<a href={mailto}>email Janel</a>.
	</p>

	<p class="crisis">
		In a crisis, call 911, or call or text <a href="tel:988">988</a>.
	</p>
</div>

<style>
	.wrap {
		display: grid;
		justify-items: center;
		align-content: center;
		min-height: 100dvh;
		padding: var(--space-xl) var(--space-m);
		text-align: center;
		background:
			radial-gradient(44rem 26rem at 50% 0%, rgb(201 224 224 / 0.45), transparent 62%), var(--bg);
	}

	.logo {
		margin-bottom: var(--space-xl);
	}

	.logo :global(img) {
		width: 180px;
		height: auto;
	}

	.code {
		font-size: var(--fs-xs);
		font-weight: 500;
		letter-spacing: var(--tracking-label);
		color: var(--accent-warm);
		margin: 0 0 var(--space-2xs);
	}

	h1 {
		font-size: var(--fs-h2);
		margin-bottom: var(--space-s);
	}

	.lead {
		max-width: 44ch;
		font-size: var(--fs-lead);
		color: var(--text-muted);
		margin-bottom: var(--space-xl);
	}

	.links {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: var(--space-xs) var(--space-m);
		padding-bottom: var(--space-l);
		border-bottom: 1px solid var(--border);
		margin-bottom: var(--space-l);
	}

	.links a {
		font-weight: 500;
		text-decoration: none;
	}

	.links a:hover {
		text-decoration: underline;
	}

	.help {
		font-size: var(--fs-sm);
		margin-bottom: var(--space-2xs);
	}

	.crisis {
		font-size: var(--fs-xs);
		color: var(--text-muted);
		margin: 0;
	}
</style>
