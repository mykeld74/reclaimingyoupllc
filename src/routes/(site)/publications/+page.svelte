<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import CtaBand from '#lib/components/CtaBand.svelte';

	type Item = {
		kind: 'Podcast' | 'Article' | 'Feature';
		outlet: string;
		title: string;
		url: string;
		blurb: string;
	};

	const items: Item[] = [
		{
			kind: 'Podcast',
			outlet: 'The Advisor with Stacey Chillemi',
			title: 'Hidden Signs of High-Functioning Depression',
			url: 'https://open.spotify.com/episode/7AhE2quubWnTcHCIsXlSUo',
			blurb:
				'On what depression looks like when someone is still showing up, still performing, and still getting everything done.'
		},
		{
			kind: 'Article',
			outlet: 'Thrive Global',
			title: 'When “I’m Fine” Isn’t Fine',
			url: 'https://community.thriveglobal.com/when-im-fine-isnt-fine-understanding-high-functioning-depression-through-the-nervous-system/',
			blurb:
				'Understanding high-functioning depression through the nervous system, rather than through willpower.'
		},
		{
			kind: 'Feature',
			outlet: 'Influential Women',
			title: 'Janel Beidel',
			url: 'https://influentialwomen.com/connect/janel-beidel',
			blurb: 'A conversation about the practice, the work, and the path into it.'
		}
	];
</script>

<Seo
	title="Publications &amp; Podcast Appearances | Janel Beidel"
	description="Podcast appearances, articles and features from Janel Beidel, LCSW on high-functioning anxiety, depression and the nervous system."
/>

<header class="hero">
	<div class="container">
		<p class="eyebrow">Publications</p>
		<h1>Where I've shown up elsewhere</h1>
		<p class="lead">
			Conversations and writing on high-functioning anxiety, depression, and what the nervous system
			has to do with both.
		</p>
	</div>
</header>

<section class="section">
	<div class="container">
		<ul class="list reveal-stagger">
			{#each items as item (item.url)}
				<li>
					<article>
						<p class="kind">{item.kind} · {item.outlet}</p>
						<h2>
							<a href={item.url} target="_blank" rel="noopener noreferrer">
								{item.title}
							</a>
						</h2>
						<p class="blurb">{item.blurb}</p>
					</article>
				</li>
			{/each}
		</ul>

		<p class="aside">
			Looking for Janel's own writing? That lives on the <a href="/blog">blog</a>.
		</p>
	</div>
</section>

<CtaBand
	heading="Recognise yourself in any of this?"
	body="Reading about it is a good start. Talking about it is a better one."
/>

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

	.list {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: 0;
	}

	.list li {
		padding-block: var(--space-l);
		border-bottom: 1px solid var(--border);
	}

	.list li:first-child {
		padding-top: 0;
	}

	.kind {
		font-size: var(--fs-xs);
		font-weight: 500;
		letter-spacing: var(--tracking-label);
		text-transform: uppercase;
		color: var(--accent-warm);
		margin-bottom: var(--space-2xs);
	}

	h2 {
		font-size: var(--fs-h3);
		margin-bottom: var(--space-2xs);
	}

	h2 a {
		color: inherit;
		text-decoration: none;
	}

	h2 a:hover {
		color: var(--tidepool);
		text-decoration: underline;
	}

	h2 a::after {
		content: ' ↗';
		font-size: 0.6em;
		vertical-align: super;
		color: var(--seafoam);
	}

	.blurb {
		color: var(--text-muted);
		max-width: var(--measure);
		margin-bottom: 0;
	}

	.aside {
		margin-top: var(--space-xl);
		font-size: var(--fs-sm);
		color: var(--text-muted);
	}
</style>
