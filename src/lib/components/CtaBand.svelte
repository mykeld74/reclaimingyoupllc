<script lang="ts">
	import { site } from '#lib/site.ts';

	type Props = {
		heading?: string;
		body?: string;
		/** Hide the secondary "call" button on pages that already show the phone. */
		showPhone?: boolean;
	};

	let {
		heading = 'Ready when you are.',
		body = 'A free 15-minute consult is a conversation, not a commitment. We’ll talk about what’s going on and whether we’re a good fit.',
		showPhone = true
	}: Props = $props();
</script>

<section class="cta on-inverse">
	<div class="container inner reveal">
		<div class="copy">
			<h2>{heading}</h2>
			<p class="lead">{body}</p>
		</div>
		<div class="actions">
			<a
				class="btn btn-primary"
				href={site.booking.consultUrl}
				target="_blank"
				rel="noopener noreferrer"
			>
				{site.booking.consultLabel}
			</a>
			{#if showPhone}
				<a class="btn btn-secondary" href={site.contact.phoneHref}>
					Call {site.contact.phone}
				</a>
			{/if}
		</div>
	</div>
</section>

<style>
	.cta {
		padding-block: var(--section-y);
	}

	.inner {
		display: grid;
		gap: var(--space-l);
		align-items: center;
	}

	@media (min-width: 56rem) {
		.inner {
			grid-template-columns: 1.3fr auto;
			gap: var(--space-2xl);
		}
	}

	.copy {
		max-width: 46ch;
	}

	.copy h2 {
		margin-bottom: var(--space-xs);
	}

	.copy p {
		margin: 0;
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-xs);
	}
</style>
