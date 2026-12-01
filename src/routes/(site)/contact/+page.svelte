<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import { site, mailto } from '#lib/site.ts';

	const [emailUser, emailDomain] = site.contact.email.split('@');
</script>

<Seo
	title="Contact Janel Beidel, LCSW | Wheat Ridge, CO"
	description="Book a free 15-minute consult with Janel Beidel, LCSW in Wheat Ridge, CO, or call (720) 915-8474. In person and telehealth across Colorado."
/>

<header class="hero">
	<div class="container">
		<p class="eyebrow">Contact</p>
		<h1>Let's talk.</h1>
		<p class="lead">
			The easiest first step is a free 15-minute consult. No forms, no commitment — just a
			conversation about what's going on and whether we're a good fit.
		</p>
		<a
			class="btn btn-primary"
			href={site.booking.consultUrl}
			target="_blank"
			rel="noopener noreferrer"
		>
			{site.booking.consultLabel}
		</a>
	</div>
</header>

<section class="section">
	<div class="container">
		<ul class="ways reveal-stagger">
			<li class="card">
				<h2>Call or text</h2>
				<p><a class="big" href={site.contact.phoneHref}>{site.contact.phone}</a></p>
				<p class="note">
					Not monitored around the clock. If you reach voicemail, leave a message and Janel will
					return it in business hours.
				</p>
			</li>
			<li class="card">
				<h2>Email</h2>
				<p><a class="big" href={mailto}>Email Janel</a></p>
				<!--
					The address sits under the action rather than being the action.
					At display size it is 27 characters in a third-width card, so it
					could only ever wrap — and the browser breaks it mid-domain
					("reclaimingyoup / llc.com"), which reads as a bug. The <wbr />
					puts any break at the @, the one place it looks deliberate.
				-->
				<p class="address">{emailUser}@<wbr />{emailDomain}</p>
				<p class="note">
					Please don't send clinical details or anything sensitive by email — it isn't a secure
					channel.
				</p>
			</li>
			<li class="card">
				<h2>Already insured?</h2>
				<p>
					<a class="big" href={site.booking.headwayUrl} target="_blank" rel="noopener noreferrer">
						Book through Headway
					</a>
				</p>
				<p class="note">
					In network with {site.insurance.join(', ')}. {site.insuranceNote}
				</p>
			</li>
		</ul>
	</div>
</section>

<section class="section visit">
	<div class="container visit-inner reveal">
		<div>
			<p class="eyebrow">The office</p>
			<h2>Wheat Ridge, Colorado</h2>
			<address>
				<a href={site.address.mapUrl} target="_blank" rel="noopener noreferrer">
					{site.address.street}<br />
					{site.address.city}, {site.address.state}
					{site.address.zip}
				</a>
			</address>
			<p>
				Convenient to {site.serviceArea.filter((a) => a !== site.address.city).join(', ')}.
				Telehealth sessions are available anywhere in {site.telehealthArea}.
			</p>
			<dl class="hours">
				<dt>Hours</dt>
				<dd>{site.hours}</dd>
			</dl>
		</div>
		<!--
			Deliberately not a Google Maps iframe. An embed would load Google's
			tracking for every visitor who opens this page, which is a poor trade
			on a therapy practice's contact page and contradicts the privacy
			policy. The button below goes to the same map, when the visitor asks.
		-->
		<!--
			TODO (Janel): add the practical arrival details clients ask about —
			parking, which entrance, which floor, lift or stairs, anything about
			the lobby or buzzer. Everything stated here must be verified; nothing
			about the building was known when this page was built.
		-->
		<div class="directions card">
			<h3>Getting here</h3>
			<ul>
				<li>Look for Suite 560.</li>
				<li>First session? Arrive a few minutes early to settle in.</li>
			</ul>
			<a
				class="btn btn-primary"
				href={site.address.mapUrl}
				target="_blank"
				rel="noopener noreferrer"
			>
				Open in Google Maps
			</a>
			<p class="privacy-note">
				Opens in a new tab. We don't embed a map here, so nothing loads from Google unless you
				choose to go.
			</p>
		</div>
	</div>
</section>

<section class="section crisis-section">
	<div class="container">
		<div class="crisis card reveal">
			<h2>If you're in crisis right now</h2>
			<p>
				This website and inbox are not monitored around the clock, and they are not an emergency
				service.
			</p>
			<ul>
				<li><strong>Emergency:</strong> call <a href="tel:911">911</a></li>
				<li>
					<strong>Suicide &amp; Crisis Lifeline:</strong> call or text
					<a href="tel:988">988</a>
				</li>
				<li>
					<strong>Colorado Crisis Services:</strong>
					<a href="tel:+18444938255">844-493-8255</a>, or text TALK to 38255
				</li>
				<li>
					<a href={site.crisis.url} target="_blank" rel="noopener noreferrer">
						coloradocrisisservices.org
					</a>
				</li>
			</ul>
			<p class="es" lang="es">
				Si es una emergencia, llame al 911. Para servicios de crisis, visite
				coloradocrisisservices.org, llame al 844-493-8255 o envíe el mensaje de texto TALK al 38255.
			</p>
		</div>
	</div>
</section>

<style>
	.hero {
		padding-block: var(--space-2xl) var(--space-xl);
		background:
			radial-gradient(48rem 28rem at 70% -20%, rgb(201 224 224 / 0.45), transparent 62%), var(--bg);
	}

	.hero .lead {
		max-width: var(--measure);
	}

	.ways {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: var(--space-m);
	}

	@media (min-width: 52rem) {
		.ways {
			grid-template-columns: repeat(3, 1fr);
		}
	}

	.ways h2 {
		font-size: var(--fs-xs);
		font-family: var(--font-body);
		font-weight: 500;
		letter-spacing: var(--tracking-label);
		text-transform: uppercase;
		color: var(--accent-warm);
		margin-bottom: var(--space-xs);
	}

	.big {
		font-family: var(--font-display);
		font-size: var(--fs-h4);
		text-decoration: none;
	}

	.big:hover {
		text-decoration: underline;
	}

	.address {
		font-size: var(--fs-sm);
		color: var(--text-muted);
		overflow-wrap: anywhere;
		margin-bottom: var(--space-xs);
	}

	.note {
		font-size: var(--fs-sm);
		color: var(--text-muted);
		margin-bottom: 0;
	}

	.visit {
		background: var(--bg-sunken);
	}

	.visit-inner {
		display: grid;
		gap: var(--space-xl);
		align-items: center;
	}

	@media (min-width: 56rem) {
		.visit-inner {
			grid-template-columns: 1fr 1.1fr;
			gap: var(--space-2xl);
		}
	}

	address {
		font-style: normal;
		font-family: var(--font-display);
		font-size: var(--fs-h4);
		line-height: 1.4;
		margin-bottom: var(--space-m);
	}

	address a {
		text-decoration: none;
	}

	address a:hover {
		text-decoration: underline;
	}

	.hours {
		margin: var(--space-m) 0 0;
	}

	.hours dt {
		font-size: var(--fs-xs);
		font-weight: 500;
		letter-spacing: var(--tracking-label);
		text-transform: uppercase;
		color: var(--accent-warm);
		margin-bottom: var(--space-3xs);
	}

	.hours dd {
		margin: 0;
	}

	.directions h3 {
		font-family: var(--font-body);
		font-size: var(--fs-xs);
		font-weight: 500;
		letter-spacing: var(--tracking-label);
		text-transform: uppercase;
		color: var(--accent-warm);
		margin-bottom: var(--space-s);
	}

	.directions ul {
		list-style: none;
		margin: 0 0 var(--space-l);
		padding: 0;
		display: grid;
		gap: var(--space-2xs);
	}

	.directions li {
		position: relative;
		padding-left: 1.5em;
		font-size: var(--fs-sm);
	}

	.directions li::before {
		content: '';
		position: absolute;
		left: 0;
		top: 0.6em;
		width: 9px;
		height: 2px;
		background: var(--seafoam);
	}

	.privacy-note {
		margin: var(--space-s) 0 0;
		font-size: var(--fs-xs);
		color: var(--text-muted);
	}

	.crisis {
		border-left: 3px solid var(--adobe);
	}

	.crisis h2 {
		font-size: var(--fs-h4);
		margin-bottom: var(--space-s);
	}

	.crisis ul {
		margin: 0 0 var(--space-m);
		padding-left: 1.2em;
	}

	.crisis li {
		margin-bottom: var(--space-3xs);
	}

	.crisis li::marker {
		color: var(--sandstone);
	}

	.es {
		font-size: var(--fs-sm);
		color: var(--text-muted);
		margin-bottom: 0;
		padding-top: var(--space-s);
		border-top: 1px solid var(--border);
	}
</style>
