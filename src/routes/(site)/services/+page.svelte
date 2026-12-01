<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import CtaBand from '#lib/components/CtaBand.svelte';
	import { services } from '#lib/content/services.ts';
	import { site } from '#lib/site.ts';

	const modalities = [
		{
			name: 'EMDR',
			full: 'Eye Movement Desensitization and Reprocessing',
			blurb:
				'Helps the brain re-file distressing memories so they stop firing as present-day threats. Janel is EMDRIA Certified, which means advanced training and consultation beyond the basic course.'
		},
		{
			name: 'Somatic & nervous system work',
			full: 'Polyvagal-informed, body-based regulation',
			blurb:
				'Trauma and anxiety live in the body. These are the real-time tools for noticing a threat response and bringing your system back to a calm baseline.'
		},
		{
			name: 'Parts work',
			full: 'IFS-informed',
			blurb:
				'A gentle look at the inner critic, the perfectionist and the pleaser — understanding why they showed up, and letting your true self lead instead.'
		},
		{
			name: 'CBT, DBT & CPT skills',
			full: 'Evidence-based skills, used selectively',
			blurb:
				'Practical tools drawn in where they help, rather than a one-size protocol applied to everyone.'
		}
	];
</script>

<Seo
	title="Anxiety, Trauma &amp; EMDR Therapy in Wheat Ridge, CO"
	description="Anxiety, trauma, EMDR and PTSD therapy for adults in Wheat Ridge, CO and online across Colorado. EMDR, somatic and parts work, tailored to you."
/>

<header class="hero">
	<div class="container">
		<p class="eyebrow">Services</p>
		<h1>Three ways in. The same goal.</h1>
		<p class="lead">
			Most people arrive recognising themselves in one of these. You don't have to pick correctly —
			we'll figure out where to start together.
		</p>
	</div>
</header>

<section class="section">
	<div class="container">
		<ul class="grid reveal-stagger">
			{#each services as service (service.slug)}
				<li class="card item">
					<h2><a href="/{service.slug}">{service.navLabel}</a></h2>
					<p class="tagline">{service.tagline}</p>
					<p class="who">
						{#if service.slug.startsWith('anxiety')}
							For the overthinking, the perfectionism, and the exhaustion of always performing.
						{:else if service.slug.startsWith('trauma')}
							For survival patterns built over years — people-pleasing, hypervigilance, guilt.
						{:else}
							For a specific event that split your life into a before and an after.
						{/if}
					</p>
					<span class="more" aria-hidden="true">Learn more →</span>
				</li>
			{/each}
		</ul>
	</div>
</section>

<section class="section modalities on-inverse">
	<div class="container">
		<div class="head reveal">
			<p class="eyebrow">The toolkit</p>
			<h2>What I actually use in the room</h2>
			<p class="lead">
				Tailored to you rather than applied by formula. Talk therapy alone often doesn't reach the
				root, because the root isn't only in your thinking.
			</p>
		</div>
		<ul class="mod-grid reveal-stagger">
			{#each modalities as m (m.name)}
				<li>
					<h3>{m.name}</h3>
					<p class="full">{m.full}</p>
					<p>{m.blurb}</p>
				</li>
			{/each}
		</ul>
	</div>
</section>

<section class="section logistics">
	<div class="container">
		<h2 class="reveal">The practical part</h2>
		<dl class="reveal-stagger">
			<div>
				<dt>Sessions</dt>
				<dd>
					Weekly, in person at {site.address.street}, {site.address.city}, or by telehealth anywhere
					in {site.telehealthArea}.
				</dd>
			</div>
			<div>
				<dt>Hours</dt>
				<dd>{site.hours} Because busy people need appointments that fit.</dd>
			</div>
			<div>
				<dt>Insurance</dt>
				<dd>In network with {site.insurance.join(', ')}. {site.insuranceNote}</dd>
			</div>
			<div>
				<dt>Getting started</dt>
				<dd>
					A free 15-minute consult, then we book a first session. You can also
					<a href={site.booking.headwayUrl} target="_blank" rel="noopener noreferrer">
						schedule directly through Headway
					</a>.
				</dd>
			</div>
		</dl>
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

	.grid {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: var(--space-m);
	}

	@media (min-width: 52rem) {
		.grid {
			grid-template-columns: repeat(3, 1fr);
		}
	}

	.item {
		position: relative;
		display: flex;
		flex-direction: column;
		transition:
			border-color 0.2s var(--ease),
			box-shadow 0.2s var(--ease),
			transform 0.2s var(--ease);
	}

	.item:hover {
		border-color: var(--seafoam);
		box-shadow: var(--shadow-m);
		transform: translateY(-2px);
	}

	.item h2 {
		font-size: var(--fs-h4);
		margin-bottom: var(--space-2xs);
	}

	.item h2 a {
		color: inherit;
		text-decoration: none;
	}

	.item h2 a::after {
		content: '';
		position: absolute;
		inset: 0;
	}

	.tagline {
		font-family: var(--font-display);
		font-style: italic;
		line-height: 1.4;
		color: var(--spruce);
		margin-bottom: var(--space-s);
	}

	.who {
		font-size: var(--fs-sm);
		color: var(--text-muted);
		margin-bottom: var(--space-m);
	}

	.more {
		margin-top: auto;
		font-size: var(--fs-sm);
		font-weight: 500;
		color: var(--tidepool);
	}

	.head {
		max-width: var(--measure);
		margin-bottom: var(--space-2xl);
	}

	.head h2 {
		margin-bottom: var(--space-s);
	}

	.head .lead {
		margin-bottom: 0;
	}

	.mod-grid {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: var(--space-xl) var(--space-l);
	}

	@media (min-width: 48rem) {
		.mod-grid {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	.mod-grid h3 {
		font-size: var(--fs-h4);
		margin-bottom: var(--space-3xs);
	}

	.full {
		font-size: var(--fs-xs);
		letter-spacing: var(--tracking-label);
		text-transform: uppercase;
		color: var(--sandstone);
		margin-bottom: var(--space-2xs);
	}

	.mod-grid p:last-child {
		color: var(--text-on-inverse-muted);
		margin-bottom: 0;
	}

	.logistics dl {
		display: grid;
		gap: var(--space-m);
		margin: 0;
	}

	.logistics dt {
		font-size: var(--fs-xs);
		font-weight: 500;
		letter-spacing: var(--tracking-label);
		text-transform: uppercase;
		color: var(--accent-warm);
		margin-bottom: var(--space-3xs);
	}

	.logistics dd {
		margin: 0;
		padding-bottom: var(--space-m);
		border-bottom: 1px solid var(--border);
		max-width: var(--measure);
	}

	.logistics div:last-child dd {
		border-bottom: 0;
		padding-bottom: 0;
	}
</style>
