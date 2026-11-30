<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import CtaBand from '#lib/components/CtaBand.svelte';
	import { site } from '#lib/site.ts';
	import janel from '#lib/assets/janel-blossom.jpg?enhanced';

	const values = ['Authenticity', 'Curiosity', 'Connection', 'Laughter', 'Growth', 'Truth'];
</script>

<Seo
	title="About Janel Beidel, LCSW"
	description="Janel Beidel is a Licensed Clinical Social Worker and EMDRIA Certified EMDR Therapist in Wheat Ridge, CO, working with adults who carry high-functioning anxiety and trauma."
	image="/og-default.png"
/>

<header class="hero">
	<div class="container hero-inner">
		<div>
			<p class="eyebrow">{site.therapist.certification}</p>
			<h1>Janel Beidel, LCSW</h1>
			<p class="tagline">
				From the outside, you look like you have it all together. Inside, you're overthinking every
				decision, saying yes when you mean no, and wondering why nothing ever feels like enough.
			</p>
			<p class="lead">That's high-functioning anxiety, and it's exactly what I help adults heal.</p>
		</div>
		<div class="portrait parallax-frame">
			<enhanced:img
				src={janel}
				alt="Janel Beidel, LCSW, smiling outdoors beneath blossoming trees."
				sizes="(min-width: 64rem) 420px, (min-width: 40rem) 45vw, 90vw"
				fetchpriority="high"
			/>
		</div>
	</div>
</header>

<section class="section">
	<!--
		Full container, no `.prose` and no width cap: this copy runs the whole
		container so it starts on the same left edge as the hero and ends on the
		same right edge as the portrait above it.
	-->
	<div class="container bio reveal">
		<p>
			I'm a Licensed Clinical Social Worker in Colorado and an EMDRIA Certified Therapist, which
			means I've completed advanced training and consultation in EMDR beyond the basic course. I
			work with people who over-perform, people-please and chase perfection, often because of
			experiences that taught them they had to earn their worth.
		</p>
		<p>
			Some of those experiences are big. Many are quieter — like being the one who wasn't invited to
			the party. We all have our own traumas, and they shape the beliefs we carry: <em>
				I'm not good enough. I'm not loveable. I'm not worthy.
			</em>
		</p>
		<p>
			In our work together, we'll gently uncover where those patterns began and how they've
			protected you, then heal the experiences underneath them. I use EMDR when appropriate, along
			with IFS/parts work, somatic and nervous-system approaches, and CBT, DBT and CPT skills —
			tailored to you.
		</p>
		<p>
			Clients tell me they feel seen, heard and not judged in our sessions, and that we laugh a lot.
			Laughter always helps.
		</p>
		<p>
			I know what it's like to feel stifled and to lose track of who you are. I share that so you
			know: I get it. Your path is your own.
		</p>

		<blockquote>
			<p>
				Your life was made to be different from everyone else's. So be YOU. That's who this world
				needs you to be.
			</p>
		</blockquote>
	</div>
</section>

<section class="section philosophy on-inverse">
	<div class="container philosophy-inner reveal">
		<div>
			<p class="eyebrow">Philosophy</p>
			<h2>Everyone has an innate capacity for healing</h2>
			<p class="lead">
				My role is to provide a safe, trauma-informed space where you're empowered to uncover
				deep-rooted patterns, process your story, and actively shape a life aligned with who you
				truly are.
			</p>
		</div>
		<div class="values">
			<h3>What I work from</h3>
			<ul>
				{#each values as value (value)}
					<li>{value}</li>
				{/each}
			</ul>
		</div>
	</div>
</section>

<section class="section background">
	<div class="container">
		<h2 class="reveal">Background</h2>
		<dl class="reveal-stagger">
			<div>
				<dt>Education</dt>
				<dd>
					Bachelor's in social work, Lancaster Bible College (2006). Master of Social Work,
					University of Denver (2014).
				</dd>
			</div>
			<div>
				<dt>Before private practice</dt>
				<dd>
					Taught at the University of Denver Graduate School of Social Work. Worked as a performance
					and policy analyst for the Colorado Department of Human Services. Helped found Bridge of
					Hope Greater Denver.
				</dd>
			</div>
			<div>
				<dt>Credentials</dt>
				<dd>{site.therapist.license}. {site.therapist.certification}.</dd>
			</div>
			<div>
				<dt>Outside the office</dt>
				<dd>Behind a camera, baking, or on a trail with a cup of coffee and a friend.</dd>
			</div>
		</dl>
	</div>
</section>

<section class="section sessions">
	<div class="container reveal">
		<h2>Sessions</h2>
		<p class="lead">
			In person at {site.address.street}, {site.address.city} — easy to reach from Arvada, Golden, Lakewood
			and west Denver — or online anywhere in {site.telehealthArea}.
		</p>
		<p>{site.hours}</p>
		<p>
			In network with {site.insurance.join(', ')}. {site.insuranceNote}
		</p>
		<div class="actions">
			<a
				class="btn btn-primary"
				href={site.booking.consultUrl}
				target="_blank"
				rel="noopener noreferrer"
			>
				{site.booking.consultLabel}
			</a>
			<a class="btn btn-secondary" href={site.contact.phoneHref}>
				Call {site.contact.phone}
			</a>
		</div>
	</div>
</section>

<CtaBand
	heading="Still reading?"
	body="That's usually a sign. A consult costs you fifteen minutes and commits you to nothing."
	showPhone={false}
/>

<style>
	.hero {
		padding-block: var(--space-2xl) var(--space-xl);
		background:
			radial-gradient(52rem 30rem at 80% -15%, rgb(201 224 224 / 0.5), transparent 62%), var(--bg);
	}

	.hero-inner {
		display: grid;
		gap: var(--space-xl);
		align-items: center;
	}

	@media (min-width: 56rem) {
		.hero-inner {
			grid-template-columns: 1.1fr 0.9fr;
			gap: var(--space-2xl);
		}
	}

	.hero h1 {
		margin-bottom: var(--space-m);
	}

	.tagline {
		font-family: var(--font-display);
		font-size: var(--fs-lead);
		line-height: 1.4;
		color: var(--spruce);
		max-width: 42ch;
	}

	.hero .lead {
		margin-bottom: 0;
		color: var(--everteal);
		font-weight: 500;
	}

	.portrait {
		order: -1;
	}

	@media (min-width: 56rem) {
		.portrait {
			order: 0;
		}
	}

	/* Radius and shadow sit on the clipping frame — see the home hero. */
	.portrait {
		width: 100%;
		max-width: 420px;
		margin-inline: auto;
		border-radius: var(--radius-l);
		box-shadow: var(--shadow-m);
	}

	@media (min-width: 56rem) {
		/*
		 * Fill the column rather than sitting centred inside it, so the
		 * portrait's right edge lands on the container edge — the same edge
		 * every section below it now ends on.
		 */
		.portrait {
			max-width: none;
		}
	}

	.portrait :global(img) {
		width: 100%;
		aspect-ratio: 4 / 5;
		object-fit: cover;
		object-position: center 20%;
	}

	.bio blockquote {
		margin: var(--space-xl) 0 0;
		padding-left: var(--space-m);
		border-left: 3px solid var(--seafoam);
		font-family: var(--font-display);
		font-size: var(--fs-h4);
		line-height: 1.4;
		color: var(--spruce);
	}

	.bio blockquote p {
		margin: 0;
	}

	.philosophy-inner {
		display: grid;
		gap: var(--space-xl);
	}

	@media (min-width: 56rem) {
		.philosophy-inner {
			grid-template-columns: 1.4fr 1fr;
			gap: var(--space-2xl);
			align-items: start;
		}
	}

	.philosophy .lead {
		margin-bottom: 0;
		max-width: var(--measure);
	}

	.values h3 {
		font-family: var(--font-body);
		font-size: var(--fs-xs);
		font-weight: 500;
		letter-spacing: var(--tracking-label);
		text-transform: uppercase;
		color: var(--sandstone);
		margin-bottom: var(--space-s);
	}

	.values ul {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-2xs);
	}

	.values li {
		padding: 0.4em 0.9em;
		border: 1px solid var(--border-inverse);
		border-radius: var(--radius-pill);
		font-size: var(--fs-sm);
		color: var(--sea-glass);
	}

	.background dl {
		display: grid;
		gap: var(--space-m);
		margin: 0;
	}

	.background dt {
		font-size: var(--fs-xs);
		font-weight: 500;
		letter-spacing: var(--tracking-label);
		text-transform: uppercase;
		color: var(--accent-warm);
		margin-bottom: var(--space-3xs);
	}

	.background dd {
		margin: 0;
		padding-bottom: var(--space-m);
		border-bottom: 1px solid var(--border);
	}

	.background div:last-child dd {
		border-bottom: 0;
		padding-bottom: 0;
	}

	.sessions {
		padding-top: 0;
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-xs);
		margin-top: var(--space-l);
	}
</style>
