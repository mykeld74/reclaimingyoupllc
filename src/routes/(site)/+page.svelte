<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import CtaBand from '#lib/components/CtaBand.svelte';
	import PostCard from '#lib/components/PostCard.svelte';
	import { site, nav } from '#lib/site.ts';
	import { faqSchema } from '#lib/schema.ts';
	import janel from '#lib/assets/janel-office.jpg?enhanced';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const services = nav.find((n) => n.href === '/services')?.children ?? [];

	// Carried over from the old homepage so the answers keep their search value.
	const faqs = [
		{
			q: 'What services does Janel Beidel, LCSW offer at Reclaiming You PLLC?',
			a: 'EMDR therapy, somatic and nervous system regulation, Internal Family Systems (IFS/parts work), and trauma-informed anxiety counseling for adults.'
		},
		{
			q: 'Where are you located, and do you offer virtual sessions?',
			a: `Reclaiming You PLLC is at ${site.address.street}, ${site.address.city}, ${site.address.state} ${site.address.zip}. In-person sessions serve ${site.serviceArea.join(', ')}. Virtual telehealth sessions are available throughout Colorado.`
		},
		{
			q: 'How does EMDR therapy help anxiety and PTSD/trauma?',
			a: 'EMDR (Eye Movement Desensitization and Reprocessing) uses bilateral stimulation to help the brain process stuck traumatic memories, reducing panic, hypervigilance, and overthinking without requiring years of talk therapy.'
		},
		{
			q: 'What are your appointment hours and do you accept insurance?',
			a: `Sessions are available mornings, afternoons, evenings, and Saturday mornings. In-network with ${site.insurance.join(', ')}. ${site.insuranceNote}`
		}
	];
</script>

<Seo
	title="Janel Beidel, LCSW | EMDR & Anxiety Therapist in Wheat Ridge, CO"
	description="Profound therapy for adults with anxiety and trauma. EMDR, somatic and parts work in Wheat Ridge, Colorado — and online statewide."
	schema={faqSchema(faqs)}
/>

<!-- ---------- Hero ---------- -->
<section class="hero">
	<div class="container hero-inner">
		<div class="hero-copy">
			<p class="eyebrow">{site.therapist.certification}</p>
			<h1>You look fine. Inside, your mind never shuts off.</h1>
			<p class="lead">
				Therapy for adults carrying anxiety and trauma — in Wheat Ridge, and online anywhere in
				Colorado.
			</p>
			<div class="hero-actions">
				<a
					class="btn btn-primary"
					href={site.booking.consultUrl}
					target="_blank"
					rel="noopener noreferrer"
				>
					{site.booking.consultLabel}
				</a>
				<a class="btn btn-secondary" href="/about">Meet Janel</a>
			</div>
		</div>
		<div class="hero-media parallax-frame">
			<enhanced:img
				src={janel}
				alt="Janel Beidel, LCSW, sitting with a notebook in her Wheat Ridge therapy office."
				sizes="(min-width: 64rem) 440px, (min-width: 40rem) 50vw, 90vw"
				fetchpriority="high"
			/>
		</div>
	</div>
</section>

<!-- ---------- Recognition ---------- -->
<section class="section recognition">
	<div class="container">
		<div class="recognition-inner reveal">
			<h2>If this sounds familiar</h2>
			<ul class="signs">
				<li>You overthink every decision.</li>
				<li>You say yes when you mean no.</li>
				<li>You feel like an impostor, despite the evidence.</li>
				<li>You can't rest without guilt.</li>
				<li>Nothing you do ever feels like enough.</li>
			</ul>
			<p class="lead note">
				That's high-functioning anxiety. It isn't a personality flaw — it's a set of survival
				patterns that once kept you safe, and we can work with them.
			</p>
		</div>
	</div>
</section>

<!-- ---------- Services ---------- -->
<section class="section services">
	<div class="container">
		<p class="eyebrow reveal">How I can help</p>
		<h2 class="reveal">Where would you like to start?</h2>
		<ul class="service-grid reveal-stagger">
			{#each services as service (service.href)}
				<li class="service card">
					<h3><a href={service.href}>{service.label}</a></h3>
					<p>{service.blurb}</p>
					<span class="more" aria-hidden="true">Learn more →</span>
				</li>
			{/each}
		</ul>
	</div>
</section>

<!-- ---------- Janel ---------- -->
<section class="section janel on-inverse">
	<div class="container janel-inner reveal">
		<div>
			<p class="eyebrow">Who you'd be working with</p>
			<h2>Warm, real-talk therapy</h2>
			<p class="lead">
				I'm Janel. I work with people who over-perform, people-please, and chase perfection —
				usually because something taught them they had to earn their worth.
			</p>
			<p>
				Together we'll find where those patterns began, understand how they protected you, and heal
				what's underneath. Clients tell me they feel seen and not judged, and that we laugh a lot.
			</p>
			<p>
				<a class="btn btn-secondary" href="/about">More about me and my approach</a>
			</p>
		</div>
		<blockquote>
			<p>
				My hope is that you leave therapy no longer striving to become someone you're not, but free
				to be the person you were always designed to be.
			</p>
		</blockquote>
	</div>
</section>

<!-- ---------- Practical ---------- -->
<section class="section practical">
	<div class="container">
		<dl class="facts reveal-stagger">
			<div>
				<dt>Where</dt>
				<dd>
					<a href={site.address.mapUrl} target="_blank" rel="noopener noreferrer">
						{site.address.street}, {site.address.city}
					</a>
					<span>Telehealth anywhere in {site.telehealthArea}.</span>
				</dd>
			</div>
			<div>
				<dt>When</dt>
				<dd>
					<span>{site.hours}</span>
					<span>Because busy people need appointments that fit.</span>
				</dd>
			</div>
			<div>
				<dt>Insurance</dt>
				<dd>
					<span>In network with {site.insurance.join(', ')}.</span>
					<span>{site.insuranceNote}</span>
				</dd>
			</div>
		</dl>
	</div>
</section>

<!-- ---------- Writing ---------- -->
{#if data.posts.length > 0}
	<section class="section writing">
		<div class="container">
			<div class="writing-head reveal">
				<div>
					<p class="eyebrow">From the blog</p>
					<h2>Things worth saying out loud</h2>
				</div>
				<a class="btn btn-secondary" href="/blog">All posts</a>
			</div>
			<ul class="post-grid reveal-stagger">
				{#each data.posts as post (post.id)}
					<li><PostCard {post} /></li>
				{/each}
			</ul>
		</div>
	</section>
{/if}

<CtaBand />

<style>
	/* ---- Hero ---- */

	.hero {
		padding-block: clamp(2.5rem, 1.5rem + 4.5vw, 5.5rem) var(--section-y);
		background:
			radial-gradient(60rem 36rem at 85% -10%, rgb(201 224 224 / 0.5), transparent 60%), var(--bg);
	}

	.hero-inner {
		display: grid;
		gap: var(--space-xl);
		align-items: center;
	}

	@media (min-width: 56rem) {
		.hero-inner {
			grid-template-columns: 1.15fr 0.85fr;
			gap: var(--space-2xl);
		}
	}

	.hero-copy h1 {
		margin-bottom: var(--space-s);
	}

	.hero-copy .lead {
		max-width: 38ch;
		margin-bottom: var(--space-l);
	}

	.hero-actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-xs);
	}

	.hero-media {
		order: -1;
	}

	@media (min-width: 56rem) {
		.hero-media {
			order: 0;
		}
	}

	/*
	 * Radius and shadow belong to the frame, not the image: the frame clips
	 * for the parallax drift, which would crop a shadow drawn on the image.
	 */
	.hero-media {
		width: 100%;
		max-width: 440px;
		margin-inline: auto;
		border-radius: var(--radius-l);
		box-shadow: var(--shadow-m);
	}

	.hero-media :global(img) {
		width: 100%;
		aspect-ratio: 4 / 5;
		object-fit: cover;
		object-position: center 22%;
	}

	/* ---- Recognition ---- */

	.recognition {
		background: var(--bg-sunken);
	}

	.recognition-inner {
		max-width: 52ch;
		margin-inline: auto;
		text-align: center;
	}

	.signs {
		list-style: none;
		margin: 0 0 var(--space-l);
		padding: 0;
		display: grid;
		gap: var(--space-2xs);
		font-family: var(--font-display);
		font-size: var(--fs-h4);
		line-height: 1.35;
		color: var(--spruce);
	}

	.note {
		margin: 0;
		font-size: var(--fs-base);
	}

	/* ---- Services ---- */

	.services .eyebrow,
	.services h2 {
		text-align: center;
	}

	.services h2 {
		margin-bottom: var(--space-xl);
	}

	.service-grid,
	.post-grid {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: var(--space-m);
	}

	@media (min-width: 48rem) {
		.service-grid,
		.post-grid {
			grid-template-columns: repeat(3, 1fr);
		}
	}

	.service {
		position: relative;
		display: flex;
		flex-direction: column;
		transition:
			border-color 0.2s var(--ease),
			box-shadow 0.2s var(--ease),
			transform 0.2s var(--ease);
	}

	.service:hover {
		border-color: var(--seafoam);
		box-shadow: var(--shadow-m);
		transform: translateY(-2px);
	}

	.service h3 {
		font-size: var(--fs-h4);
		margin-bottom: var(--space-2xs);
	}

	.service h3 a {
		color: inherit;
		text-decoration: none;
	}

	.service h3 a::after {
		content: '';
		position: absolute;
		inset: 0;
	}

	.service p {
		font-size: var(--fs-sm);
		color: var(--text-muted);
		margin-bottom: var(--space-m);
	}

	.service .more {
		margin-top: auto;
		font-size: var(--fs-sm);
		font-weight: 500;
		color: var(--tidepool);
	}

	/* ---- Janel ---- */

	.janel-inner {
		display: grid;
		gap: var(--space-xl);
	}

	@media (min-width: 56rem) {
		.janel-inner {
			grid-template-columns: 1.1fr 0.9fr;
			gap: var(--space-2xl);
			align-items: center;
		}
	}

	.janel p:last-child {
		margin-bottom: 0;
		margin-top: var(--space-l);
	}

	blockquote {
		margin: 0;
		padding-left: var(--space-m);
		border-left: 3px solid var(--seafoam);
		font-family: var(--font-display);
		font-size: var(--fs-h4);
		line-height: 1.4;
		color: var(--sea-glass);
	}

	blockquote p {
		margin: 0;
	}

	/* ---- Practical ---- */

	.practical {
		padding-block: var(--space-2xl);
	}

	.facts {
		display: grid;
		gap: var(--space-l);
		margin: 0;
	}

	@media (min-width: 48rem) {
		.facts {
			grid-template-columns: repeat(3, 1fr);
			gap: var(--space-xl);
		}
	}

	.facts dt {
		font-size: var(--fs-xs);
		font-weight: 500;
		letter-spacing: var(--tracking-label);
		text-transform: uppercase;
		color: var(--accent-warm);
		padding-bottom: var(--space-2xs);
		border-bottom: 1px solid var(--border);
		margin-bottom: var(--space-xs);
	}

	.facts dd {
		margin: 0;
		display: grid;
		gap: var(--space-3xs);
		font-size: var(--fs-sm);
	}

	.facts dd span:last-child {
		color: var(--text-muted);
	}

	/* ---- Writing ---- */

	.writing {
		background: var(--bg-sunken);
	}

	.writing-head {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		justify-content: space-between;
		gap: var(--space-m);
		margin-bottom: var(--space-xl);
	}

	.writing-head h2 {
		margin: 0;
	}
</style>
