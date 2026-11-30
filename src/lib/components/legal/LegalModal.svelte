<script lang="ts">
	import { legalDocs, type LegalDoc } from '#lib/content/legal.ts';
	import TermsOfUseContent from './TermsOfUseContent.svelte';
	import PrivacyPolicyContent from './PrivacyPolicyContent.svelte';

	type Props = {
		/** Which document to show, or null for closed. */
		doc: LegalDoc | null;
		onclose: () => void;
	};

	let { doc, onclose }: Props = $props();

	let dialog = $state<HTMLDialogElement | null>(null);
	let scroller = $state<HTMLDivElement | null>(null);

	/**
	 * The document last shown, which deliberately outlives `doc`.
	 *
	 * Rendering the panel straight from `doc` meant it unmounted the moment
	 * the modal was dismissed, so the dialog spent its closing transition
	 * animating an empty box — the exit looked instant even though the
	 * element really was fading. Latching the value keeps the content on
	 * screen until the animation has finished. There's nothing to reset: a
	 * closed dialog is `display: none`, and opening the other document
	 * replaces this anyway.
	 */
	let shown = $state<LegalDoc | null>(null);

	/**
	 * `showModal()` is what makes this a real modal: the browser traps focus,
	 * marks the rest of the page inert, and handles Escape — none of which a
	 * hand-rolled overlay gets for free.
	 */
	$effect(() => {
		const el = dialog;
		if (!el) return;

		if (doc) {
			shown = doc;
			if (!el.open) {
				el.showModal();
				// A second document opened from the first should start at the top.
				scroller?.scrollTo({ top: 0 });
			}
		} else if (el.open) {
			el.close();
		}
	});

	// Clicking the backdrop closes. The dialog element is the backdrop, so a
	// click that lands on it rather than on the panel inside means "outside".
	function onBackdropClick(event: MouseEvent) {
		if (event.target === dialog) onclose();
	}
</script>

<dialog
	bind:this={dialog}
	class="sheet"
	aria-labelledby="legal-title"
	{onclose}
	onclick={onBackdropClick}
>
	{#if shown}
		{@const meta = legalDocs[shown]}
		<div class="panel">
			<header class="head">
				<div>
					<h2 id="legal-title">{meta.title}</h2>
					<p class="updated">Last updated: {meta.updated}</p>
				</div>
				<button type="button" class="close" onclick={onclose} aria-label="Close">
					<svg viewBox="0 0 16 16" aria-hidden="true">
						<path
							d="M3 3l10 10M13 3L3 13"
							fill="none"
							stroke="currentColor"
							stroke-width="1.6"
							stroke-linecap="round"
						/>
					</svg>
				</button>
			</header>

			<div class="body rich legal" bind:this={scroller} tabindex="-1">
				{#if shown === 'terms'}
					<TermsOfUseContent />
				{:else}
					<PrivacyPolicyContent />
				{/if}
			</div>

			<footer class="foot">
				<a href={meta.href} target="_blank" rel="noopener">Open as a page ↗</a>
				<button type="button" class="btn btn-primary" onclick={onclose}>Close</button>
			</footer>
		</div>
	{/if}
</dialog>

<style>
	.sheet {
		--sheet-w: 58rem;
		--sheet-h: 56rem;

		width: min(var(--sheet-w), calc(100vw - 2 * var(--space-m)));
		height: min(var(--sheet-h), calc(100dvh - 2 * var(--space-l)));
		max-height: none;
		padding: 0;
		border: 1px solid var(--border);
		border-radius: var(--radius-l);
		background: var(--bg);
		color: var(--text);
		box-shadow: var(--shadow-m);
		overflow: hidden;

		/*
		 * Animating a dialog in and out needs `display` and `overlay` to be
		 * transitioned discretely — otherwise it vanishes the instant it's
		 * closed and the exit animation never runs.
		 */
		opacity: 0;
		translate: 0 12px;
		scale: 0.98;
		transition:
			opacity 0.26s var(--ease),
			translate 0.26s var(--ease),
			scale 0.26s var(--ease),
			overlay 0.26s allow-discrete,
			display 0.26s allow-discrete;
	}

	.sheet[open] {
		opacity: 1;
		translate: 0 0;
		scale: 1;
	}

	/* The opening frame. Without this the dialog would pop in fully formed. */
	@starting-style {
		.sheet[open] {
			opacity: 0;
			translate: 0 12px;
			scale: 0.98;
		}
	}

	.sheet::backdrop {
		background: rgb(27 44 49 / 0.45);
		backdrop-filter: blur(3px);
		opacity: 0;
		transition:
			opacity 0.26s var(--ease),
			overlay 0.26s allow-discrete,
			display 0.26s allow-discrete;
	}

	.sheet[open]::backdrop {
		opacity: 1;
	}

	@starting-style {
		.sheet[open]::backdrop {
			opacity: 0;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.sheet,
		.sheet::backdrop {
			transition: none;
		}
	}

	.panel {
		display: grid;
		grid-template-rows: auto minmax(0, 1fr) auto;
		height: 100%;
	}

	.head {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: var(--space-m);
		padding: var(--space-m) var(--space-l);
		border-bottom: 1px solid var(--border);
		background: var(--bg-raised);
	}

	.head h2 {
		font-size: var(--fs-h4);
		margin: 0 0 2px;
	}

	.updated {
		font-size: var(--fs-xs);
		color: var(--text-muted);
		margin: 0;
	}

	.close {
		display: grid;
		place-items: center;
		width: 36px;
		height: 36px;
		flex-shrink: 0;
		border: 1px solid transparent;
		border-radius: 50%;
		background: none;
		color: var(--text-muted);
		cursor: pointer;
		transition:
			background-color 0.15s var(--ease),
			color 0.15s var(--ease);
	}

	.close:hover {
		background: var(--bg-sunken);
		color: var(--everteal);
	}

	.close svg {
		width: 15px;
		height: 15px;
	}

	.body {
		overflow-y: auto;
		overscroll-behavior: contain;
		padding: var(--space-l) var(--space-xl);
	}

	.body:focus {
		outline: none;
	}

	.foot {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-m);
		padding: var(--space-s) var(--space-l);
		border-top: 1px solid var(--border);
		background: var(--bg-raised);
	}

	.foot a {
		font-size: var(--fs-xs);
	}

	@media (max-width: 30rem) {
		.head,
		.body,
		.foot {
			padding-inline: var(--space-m);
		}
	}
</style>
