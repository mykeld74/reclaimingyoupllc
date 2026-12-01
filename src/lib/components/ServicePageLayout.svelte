<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import CtaBand from '#lib/components/CtaBand.svelte';
	import { site } from '#lib/site.ts';
	import { breadcrumbSchema, serviceSchema } from '#lib/schema.ts';
	import { services, type ServicePage, type Detail } from '#lib/content/services.ts';
	import type { Picture } from '@sveltejs/enhanced-img';

	type Props = {
		service: ServicePage;
		/**
		 * Optional hero image. `enhanced:img` needs a literal import, so each
		 * route passes its own rather than naming a file in the content data.
		 * Pages without one simply render a text-only hero.
		 */
		image?: Picture;
		imageAlt?: string;
		/** Source images differ in orientation; the frame follows each one. */
		imageRatio?: string;
	};

	let { service, image, imageAlt = '', imageRatio = '4 / 5' }: Props = $props();

	/** The intro list is plain strings; the rest are term/description pairs. */
	function isDetail(item: Detail | string): item is Detail {
		return typeof item !== 'string';
	}

	const crumbs = $derived(
		breadcrumbSchema([
			{ name: 'Home', href: '/' },
			{ name: 'Services', href: '/services' },
			{ name: service.navLabel, href: `/${service.slug}` }
		])
	);

	/** The other two treatments, so each page links onward rather than dead-ending. */
	const others = $derived(services.filter((s) => s.slug !== service.slug));

	const pageSchema = $derived(
		serviceSchema({
			name: service.h1,
			description: service.metaDescription,
			url: `/${service.slug}`,
			therapyType: service.therapyType
		})
	);
</script>

<Seo
	title={service.metaTitle}
	description={service.metaDescription}
	schema={[pageSchema, crumbs]}
/>

<article>
	<header class="hero">
		<div class={['container', { 'hero-split': image }]}>
			<div class="hero-copy">
				<nav class="crumbs" aria-label="Breadcrumb">
					<a href="/services">Services</a>
					<span aria-hidden="true">/</span>
					<span>{service.navLabel}</span>
				</nav>
				<h1>{service.h1}</h1>
				<p class="tagline">{service.tagline}</p>
			</div>

			{#if image}
				<div class="hero-media parallax-frame" style="--ratio: {imageRatio}">
					<enhanced:img
						src={image}
						alt={imageAlt}
						sizes="(min-width: 56rem) 440px, 90vw"
						fetchpriority="high"
					/>
				</div>
			{/if}
		</div>
	</header>

	<section class="section intro">
		<!--
			Full container, no width cap. Every section on these pages shares the
			hero's left and right edges, so the copy ends flush with the hero
			image rather than stopping short of it.
		-->
		<div class="container reveal">
			{#each service.intro as para (para)}
				<p>{para}</p>
			{/each}

			{#if service.introList}
				<ul class="plain">
					{#each service.introList as item (item)}
						<li>{item}</li>
					{/each}
				</ul>
			{/if}

			{#if service.introOutro}
				<p class="outro">{service.introOutro}</p>
			{/if}
		</div>
	</section>

	{#each [service.signs, service.approach, service.process] as block, i (block.heading)}
		<section class={['section block', { shaded: i % 2 === 0 }]}>
			<div class="container">
				<h2 class="reveal">{block.heading}</h2>
				{#if block.intro}
					<p class="lead">{block.intro}</p>
				{/if}
				<dl class={['details', 'reveal-stagger', { numbered: block === service.process }]}>
					{#each block.items as item, n (isDetail(item) ? item.term : item)}
						{#if isDetail(item)}
							<div class="detail">
								{#if block === service.process}
									<span class="step" aria-hidden="true">{n + 1}</span>
								{/if}
								<dt>{item.term}</dt>
								<dd>{item.description}</dd>
							</div>
						{:else}
							<div class="detail"><dt>{item}</dt></div>
						{/if}
					{/each}
				</dl>
			</div>
		</section>
	{/each}

	<!--
		Cross-links between the three treatment pages. People often arrive on the
		wrong one — the distinction between "trauma" and "PTSD" is not obvious
		from outside — and internally linked pages are also read as a group
		rather than three unrelated documents.
	-->
	<section class="section related">
		<div class="container">
			<h2>Other ways I can help</h2>
			<ul>
				{#each others as other (other.slug)}
					<li class="card">
						<h3><a href="/{other.slug}">{other.navLabel}</a></h3>
						<p>{other.tagline}</p>
						<span class="more" aria-hidden="true">Read more →</span>
					</li>
				{/each}
			</ul>
		</div>
	</section>

	<section class="section closing">
		<div class="container reveal">
			<h2>{service.closing.heading}</h2>
			{#each service.closing.body as para (para)}
				<p class="lead">{para}</p>
			{/each}
			<div class="actions">
				<a
					class="btn btn-primary"
					href={site.booking.consultUrl}
					target="_blank"
					rel="noopener noreferrer"
				>
					{site.booking.consultLabel}
				</a>
				<a class="btn btn-secondary" href="/contact">Other ways to reach me</a>
			</div>
		</div>
	</section>
</article>

<CtaBand
	heading="Not sure which of these fits?"
	body="That's a completely normal place to start. Book a free consult and we'll work it out together."
	showPhone={true}
/>

<style>
	.hero {
		padding-block: var(--space-2xl) var(--space-xl);
		background:
			radial-gradient(48rem 28rem at 70% -20%, rgb(201 224 224 / 0.45), transparent 62%), var(--bg);
	}

	.hero-split {
		display: grid;
		gap: var(--space-xl);
		align-items: center;
	}

	@media (min-width: 56rem) {
		.hero-split {
			grid-template-columns: 1.15fr 0.85fr;
			gap: var(--space-2xl);
		}
	}

	.hero-media {
		order: -1;
		width: 100%;
		max-width: 440px;
		margin-inline: auto;
		box-shadow: var(--shadow-m);
	}

	@media (min-width: 56rem) {
		.hero-media {
			order: 0;
		}
	}

	.hero-media :global(img) {
		width: 100%;
		aspect-ratio: var(--ratio);
		object-fit: cover;
	}

	.crumbs {
		display: flex;
		gap: var(--space-2xs);
		font-size: var(--fs-xs);
		letter-spacing: 0.04em;
		text-transform: uppercase;
		color: var(--text-muted);
		margin-bottom: var(--space-s);
	}

	.crumbs a {
		color: var(--accent-warm);
		text-decoration: none;
	}

	.crumbs a:hover {
		text-decoration: underline;
	}

	.hero h1 {
		margin-bottom: var(--space-m);
	}

	.tagline {
		font-family: var(--font-display);
		font-size: var(--fs-lead);
		font-style: italic;
		line-height: 1.4;
		color: var(--spruce);
		max-width: 44ch;
		margin: 0;
	}

	.intro {
		padding-block: var(--space-xl);
	}

	.plain {
		list-style: none;
		margin: 0 0 var(--space-m);
		padding: 0;
		display: grid;
		gap: var(--space-2xs);
	}

	.plain li {
		position: relative;
		padding-left: 1.6em;
		font-style: italic;
		color: var(--spruce);
	}

	.plain li::before {
		content: '';
		position: absolute;
		left: 0;
		top: 0.62em;
		width: 10px;
		height: 2px;
		background: var(--seafoam);
	}

	.outro {
		font-weight: 600;
		color: var(--everteal);
		margin-bottom: 0;
	}

	.block.shaded {
		background: var(--bg-sunken);
	}

	.block h2 {
		margin-bottom: var(--space-s);
	}

	.block .lead {
		margin-bottom: var(--space-xl);
	}

	.details {
		display: grid;
		gap: var(--space-m);
		margin: 0;
	}

	.detail {
		position: relative;
		padding-left: var(--space-m);
		border-left: 2px solid var(--sea-glass);
	}

	.numbered .detail {
		padding-left: 3.25rem;
		border-left: 0;
		min-height: 2.25rem;
	}

	.step {
		position: absolute;
		left: 0;
		top: 0;
		display: grid;
		place-items: center;
		width: 2.25rem;
		height: 2.25rem;
		border-radius: 50%;
		background: var(--tidepool);
		color: var(--oatmeal);
		font-size: var(--fs-sm);
		font-weight: 500;
	}

	dt {
		font-family: var(--font-display);
		font-size: var(--fs-h4);
		line-height: 1.3;
		letter-spacing: var(--tracking-display);
		color: var(--everteal);
		margin-bottom: var(--space-3xs);
	}

	dd {
		margin: 0;
		color: var(--text-muted);
	}

	.related {
		background: var(--bg-sunken);
	}

	.related h2 {
		font-size: var(--fs-h3);
		margin-bottom: var(--space-l);
	}

	.related ul {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: var(--space-m);
	}

	@media (min-width: 48rem) {
		.related ul {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	.related li {
		position: relative;
		display: flex;
		flex-direction: column;
		transition:
			border-color 0.2s var(--ease),
			box-shadow 0.2s var(--ease),
			transform 0.2s var(--ease);
	}

	.related li:hover {
		border-color: var(--seafoam);
		box-shadow: var(--shadow-m);
		transform: translateY(-2px);
	}

	.related h3 {
		font-size: var(--fs-h4);
		margin-bottom: var(--space-2xs);
	}

	.related h3 a {
		color: inherit;
		text-decoration: none;
	}

	.related h3 a::after {
		content: '';
		position: absolute;
		inset: 0;
	}

	.related p {
		font-size: var(--fs-sm);
		font-style: italic;
		color: var(--text-muted);
		margin-bottom: var(--space-m);
	}

	.related .more {
		margin-top: auto;
		font-size: var(--fs-sm);
		font-weight: 500;
		color: var(--tidepool);
	}

	.closing {
		padding-block: var(--space-2xl);
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-xs);
		margin-top: var(--space-l);
	}
</style>
