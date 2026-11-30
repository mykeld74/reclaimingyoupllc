<script lang="ts">
	import { enhance } from '$app/forms';
	import { page } from '$app/state';
	import { site } from '#lib/site.ts';
	import logo from '#lib/assets/logo-full.png?enhanced';
	import type { PageProps } from './$types';

	let { form }: PageProps = $props();

	let submitting = $state(false);
	const redirectTo = $derived(page.url.searchParams.get('redirectTo') ?? '/admin');
</script>

<svelte:head>
	<title>Sign in | {site.name}</title>
</svelte:head>

<div class="box">
	<a class="logo" href="/" aria-label="{site.name} — home">
		<enhanced:img src={logo} alt={site.name} width="190" sizes="190px" />
	</a>

	<h1>Sign in</h1>
	<p class="sub">Manage posts for the {site.name} blog.</p>

	<form
		method="POST"
		use:enhance={() => {
			submitting = true;
			return async ({ update }) => {
				await update();
				submitting = false;
			};
		}}
	>
		<input type="hidden" name="redirectTo" value={redirectTo} />

		{#if form?.message}
			<p class="error" role="alert">{form.message}</p>
		{/if}

		<label>
			<span>Email</span>
			<!-- svelte-ignore a11y_autofocus -->
			<input
				type="email"
				name="email"
				value={form?.email ?? ''}
				autocomplete="username"
				required
				autofocus
			/>
		</label>

		<label>
			<span>Password</span>
			<input type="password" name="password" autocomplete="current-password" required />
		</label>

		<button class="btn btn-primary" type="submit" disabled={submitting}>
			{submitting ? 'Signing in…' : 'Sign in'}
		</button>
	</form>

	<p class="note">
		Accounts are created from the command line, not here. If you're locked out, run
		<code>pnpm admin:create</code>.
	</p>
</div>

<style>
	.box {
		width: 100%;
		max-width: 26rem;
		padding: var(--space-xl);
		background: var(--bg-raised);
		border: 1px solid var(--border);
		border-radius: var(--radius-l);
		box-shadow: var(--shadow-m);
	}

	.logo {
		display: block;
		margin-bottom: var(--space-l);
	}

	.logo :global(img) {
		width: 170px;
		height: auto;
	}

	h1 {
		font-size: var(--fs-h3);
		margin-bottom: var(--space-3xs);
	}

	.sub {
		color: var(--text-muted);
		font-size: var(--fs-sm);
		margin-bottom: var(--space-l);
	}

	form {
		display: grid;
		gap: var(--space-m);
	}

	label {
		display: grid;
		gap: var(--space-3xs);
	}

	label span {
		font-size: var(--fs-sm);
		font-weight: 500;
		color: var(--everteal);
	}

	input {
		padding: 0.7em 0.9em;
		border: 1px solid var(--border-strong);
		border-radius: var(--radius-m);
		background: var(--bg);
		font: inherit;
		font-size: var(--fs-sm);
		color: var(--text);
	}

	input:focus-visible {
		border-color: var(--tidepool);
	}

	.error {
		margin: 0;
		padding: var(--space-xs) var(--space-s);
		background: #f6e9e4;
		border-left: 3px solid var(--adobe);
		border-radius: var(--radius-s);
		font-size: var(--fs-sm);
		color: #5c3a26;
	}

	.note {
		margin: var(--space-l) 0 0;
		padding-top: var(--space-m);
		border-top: 1px solid var(--border);
		font-size: var(--fs-xs);
		color: var(--text-muted);
	}

	code {
		font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
		background: var(--bg-sunken);
		padding: 0.15em 0.4em;
		border-radius: var(--radius-s);
	}
</style>
