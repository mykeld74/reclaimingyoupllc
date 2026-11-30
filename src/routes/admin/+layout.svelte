<script lang="ts">
	import { page } from '$app/state';
	import { site } from '#lib/site.ts';
	// The brand kit's reversed mark. The full-colour logo must not sit on
	// Everteal or Pine Ink — its slate trunk and roots disappear into the
	// field, leaving the leaves floating on their own.
	import tree from '#lib/assets/tree-mark-reversed.png?enhanced';
	import type { LayoutProps } from './$types';

	let { data, children }: LayoutProps = $props();

	const onLogin = $derived(page.url.pathname === '/admin/login');
</script>

<svelte:head>
	<meta name="robots" content="noindex, nofollow" />
</svelte:head>

<div class="shell">
	{#if !onLogin && data.user}
		<header class="topbar">
			<div class="inner">
				<a class="brand" href="/admin">
					<enhanced:img src={tree} alt="" width="30" sizes="30px" />
					<span>{site.name}</span>
					<span class="chip">Admin</span>
				</a>

				<nav aria-label="Admin">
					<a href="/admin" class={{ current: page.url.pathname === '/admin' }}>Posts</a>
					<a href="/admin/posts/new">New post</a>
					<a href="/" target="_blank" rel="noopener">View site ↗</a>
				</nav>

				<div class="who">
					<span class="email">{data.user.email}</span>
					<form method="POST" action="/admin/logout">
						<button type="submit" class="link">Sign out</button>
					</form>
				</div>
			</div>
		</header>
	{/if}

	<main class="content" class:centered={onLogin}>
		{@render children()}
	</main>
</div>

<style>
	.shell {
		min-height: 100dvh;
		display: flex;
		flex-direction: column;
		background: var(--bg-sunken);
	}

	.topbar {
		position: sticky;
		top: 0;
		z-index: 20;
		background: var(--everteal);
		color: var(--oatmeal);
	}

	.inner {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-s) var(--space-m);
		max-width: 86rem;
		margin-inline: auto;
		padding: var(--space-xs) var(--space-m);
	}

	.brand {
		display: flex;
		align-items: center;
		gap: var(--space-2xs);
		color: var(--oatmeal);
		font-family: var(--font-display);
		font-size: var(--fs-sm);
		text-decoration: none;
	}

	.brand :global(img) {
		width: 28px;
		height: auto;
	}

	.chip {
		padding: 0.15em 0.6em;
		border: 1px solid var(--border-inverse);
		border-radius: var(--radius-pill);
		font-family: var(--font-body);
		font-size: 0.7rem;
		letter-spacing: var(--tracking-label);
		text-transform: uppercase;
		color: var(--sandstone);
	}

	nav {
		display: flex;
		gap: var(--space-s);
		margin-right: auto;
	}

	nav a {
		font-size: var(--fs-sm);
		color: var(--sea-glass);
		text-decoration: none;
		padding: var(--space-3xs) 0;
		border-bottom: 2px solid transparent;
	}

	nav a:hover {
		color: var(--oatmeal);
	}

	nav a.current {
		color: var(--oatmeal);
		border-bottom-color: var(--seafoam);
	}

	.who {
		display: flex;
		align-items: center;
		gap: var(--space-s);
		font-size: var(--fs-xs);
		color: var(--sea-glass);
	}

	.email {
		opacity: 0.8;
	}

	.who form {
		margin: 0;
	}

	.link {
		border: 0;
		background: none;
		padding: 0;
		font: inherit;
		color: var(--sea-glass);
		text-decoration: underline;
		cursor: pointer;
	}

	.link:hover {
		color: var(--oatmeal);
	}

	.content {
		flex: 1;
		width: 100%;
	}

	.content.centered {
		display: grid;
		place-items: center;
		padding: var(--space-l);
	}
</style>
