<script lang="ts">
	import { site, nav, mailto } from '#lib/site.ts';
	// The brand kit's reversed mark. The full-colour logo must not sit on
	// Everteal or Pine Ink — its slate trunk and roots disappear into the
	// field, leaving the leaves floating on their own.
	import tree from '#lib/assets/tree-mark-reversed.png?enhanced';
	import LegalModal from '#lib/components/legal/LegalModal.svelte';
	import { legalDocs, type LegalDoc } from '#lib/content/legal.ts';

	const year = new Date().getFullYear();
	const services = nav.find((n) => n.href === '/services')?.children ?? [];

	let openDoc = $state<LegalDoc | null>(null);

	/**
	 * These stay real links to real pages: they work without JavaScript, can be
	 * opened in a new tab, and are crawlable. A plain left click is intercepted
	 * to show the modal instead, which keeps the visitor where they were.
	 */
	function openInModal(event: MouseEvent, doc: LegalDoc) {
		if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
			return;
		}
		event.preventDefault();
		openDoc = doc;
	}
</script>

<footer class="footer on-inverse">
	<div class="container">
		<div class="grid">
			<div class="brand-col">
				<a href="/" class="mark" aria-label="{site.name} — home">
					<enhanced:img src={tree} alt="" width="64" sizes="64px" />
				</a>
				<p class="name">{site.name}</p>
				<p class="tag">{site.tagline}</p>
				<p class="cred">
					{site.therapist.fullTitle}<br />
					{site.therapist.certification}
				</p>
			</div>

			<nav class="col" aria-label="Services">
				<h2>Services</h2>
				<ul>
					{#each services as s (s.href)}
						<li><a href={s.href}>{s.label}</a></li>
					{/each}
				</ul>
			</nav>

			<nav class="col" aria-label="Practice">
				<h2>Practice</h2>
				<ul>
					<li><a href="/about">About Janel</a></li>
					<li><a href="/blog">Blog</a></li>
					<li><a href="/publications">Publications</a></li>
					<li><a href="/contact">Contact</a></li>
				</ul>
			</nav>

			<div class="col">
				<h2>Visit</h2>
				<address>
					<a href={site.address.mapUrl} target="_blank" rel="noopener noreferrer">
						{site.address.street}<br />
						{site.address.city}, {site.address.state}
						{site.address.zip}
					</a>
					<a href={site.contact.phoneHref}>{site.contact.phone}</a>
					<a href={mailto}>{site.contact.email}</a>
				</address>
				<p class="hours">{site.hours}</p>
			</div>
		</div>

		<aside class="crisis">
			<p>
				<strong>In a crisis?</strong> This site is not monitored. If this is an emergency, call 911.
				For crisis support, call or text <a href="tel:988">988</a>, call
				<a href="tel:+18444938255">844-493-8255</a>, text TALK to 38255, or visit
				<a href={site.crisis.url} target="_blank" rel="noopener noreferrer">
					coloradocrisisservices.org
				</a>.
			</p>
		</aside>

		<div class="base">
			<p>© {year} {site.name}. All rights reserved.</p>
			<p class="license">{site.therapist.license}</p>
			<ul class="legal">
				<li>
					<a href={legalDocs.privacy.href} onclick={(e) => openInModal(e, 'privacy')}>
						{legalDocs.privacy.title}
					</a>
				</li>
				<li>
					<a href={legalDocs.terms.href} onclick={(e) => openInModal(e, 'terms')}>
						{legalDocs.terms.title}
					</a>
				</li>
			</ul>
		</div>
	</div>
</footer>

<LegalModal doc={openDoc} onclose={() => (openDoc = null)} />

<style>
	.footer {
		padding-block: var(--space-2xl) var(--space-l);
		font-size: var(--fs-sm);
	}

	.grid {
		display: grid;
		gap: var(--space-xl) var(--space-l);
		grid-template-columns: 1fr;
	}

	@media (min-width: 40rem) {
		.grid {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	@media (min-width: 64rem) {
		.grid {
			grid-template-columns: 1.4fr 1fr 1fr 1.2fr;
			gap: var(--space-l);
		}
	}

	.mark {
		display: inline-block;
		margin-bottom: var(--space-s);
	}

	.mark :global(img) {
		width: 56px;
		height: auto;
	}

	.name {
		font-family: var(--font-display);
		font-size: var(--fs-h4);
		color: var(--oatmeal);
		margin: 0 0 var(--space-3xs);
	}

	.tag {
		color: var(--seafoam);
		margin: 0 0 var(--space-s);
	}

	.cred {
		color: var(--text-on-inverse-muted);
		line-height: 1.6;
		margin: 0;
	}

	.col h2 {
		font-family: var(--font-body);
		font-size: var(--fs-xs);
		font-weight: 500;
		letter-spacing: var(--tracking-label);
		text-transform: uppercase;
		color: var(--sandstone);
		margin: 0 0 var(--space-s);
	}

	.col ul {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: var(--space-2xs);
	}

	.col a {
		text-decoration: none;
	}

	.col a:hover {
		text-decoration: underline;
	}

	address {
		font-style: normal;
		display: grid;
		gap: var(--space-2xs);
	}

	.hours {
		margin: var(--space-s) 0 0;
		color: var(--text-on-inverse-muted);
		line-height: 1.5;
	}

	.crisis {
		margin-top: var(--space-2xl);
		padding: var(--space-m);
		background: rgb(255 255 255 / 0.05);
		border: 1px solid var(--border-inverse);
		border-left: 3px solid var(--sandstone);
		border-radius: var(--radius-m);
	}

	.crisis p {
		margin: 0;
		max-width: var(--measure);
		color: var(--text-on-inverse-muted);
	}

	.crisis strong {
		color: var(--oatmeal);
	}

	.base {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-xs) var(--space-m);
		margin-top: var(--space-l);
		padding-top: var(--space-m);
		border-top: 1px solid var(--border-inverse);
		font-size: var(--fs-xs);
		color: var(--text-on-inverse-muted);
	}

	.base p {
		margin: 0;
	}

	.license {
		opacity: 0.8;
	}

	.legal {
		display: flex;
		gap: var(--space-m);
		list-style: none;
		margin: 0;
		padding: 0;
		margin-left: auto;
	}

	.legal a {
		text-decoration: none;
	}

	.legal a:hover {
		text-decoration: underline;
	}
</style>
