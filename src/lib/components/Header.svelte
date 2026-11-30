<script lang="ts">
	import { page } from '$app/state';
	import { afterNavigate } from '$app/navigation';
	import { nav, site } from '#lib/site.ts';
	import logo from '#lib/assets/logo-full.png?enhanced';

	let menuOpen = $state(false);
	let servicesOpen = $state(false);

	/**
	 * The header starts tall with a large logo and shrinks once the page moves.
	 * The two thresholds are deliberately different: a single one would flip
	 * back and forth while the header's own height change nudges the scroll
	 * position, which reads as a flicker.
	 */
	let compact = $state(false);

	/**
	 * Measured rather than assumed. The bar's height changes with the
	 * breakpoint and with `compact`, and the mobile drawer hangs off its
	 * bottom edge — a hard-coded offset would leave a gap or an overlap.
	 */
	let headerHeight = $state(64);

	function readScroll() {
		const y = window.scrollY;
		if (!compact && y > 48) compact = true;
		else if (compact && y < 16) compact = false;
	}

	// Set the opening state before paint — a reload partway down a page should
	// not start tall and then visibly collapse.
	$effect(() => {
		readScroll();
	});

	const path = $derived(page.url.pathname);

	function isCurrent(href: string): boolean {
		if (href === '/') return path === '/';
		return path === href || path.startsWith(href + '/');
	}

	/** A parent is "current" when one of its children is. */
	function sectionCurrent(item: (typeof nav)[number]): boolean {
		return isCurrent(item.href) || (item.children?.some((c) => isCurrent(c.href)) ?? false);
	}

	// Close everything on navigation.
	afterNavigate(() => {
		menuOpen = false;
		servicesOpen = false;
	});

	// Don't let the page scroll behind the mobile menu.
	$effect(() => {
		if (!menuOpen) return;
		const previous = document.body.style.overflow;
		document.body.style.overflow = 'hidden';
		return () => {
			document.body.style.overflow = previous;
		};
	});
</script>

<svelte:window
	onscroll={readScroll}
	onkeydown={(e: KeyboardEvent) => {
		if (e.key === 'Escape') {
			menuOpen = false;
			servicesOpen = false;
		}
	}}
/>

<a class="skip" href="#main">Skip to content</a>

<header class={['header', { compact }]} bind:clientHeight={headerHeight}>
	<div class="container bar">
		<a class="brand" href="/" aria-label="{site.name} — home">
			<enhanced:img src={logo} alt="" width="190" sizes="190px" />
			<span class="visually-hidden">{site.name}</span>
		</a>

		<nav class="desktop" aria-label="Main">
			<ul class="nav-list">
				{#each nav as item (item.href)}
					<li
						class={['nav-item', { 'has-children': item.children }]}
						onmouseenter={() => item.children && (servicesOpen = true)}
						onmouseleave={() => item.children && (servicesOpen = false)}
					>
						{#if item.children}
							<button
								type="button"
								class={['nav-link', { current: sectionCurrent(item) }]}
								aria-expanded={servicesOpen}
								onclick={() => (servicesOpen = !servicesOpen)}
							>
								{item.label}
								<svg viewBox="0 0 10 6" aria-hidden="true" class="chev">
									<path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.5" />
								</svg>
							</button>
							<div class={['dropdown', { open: servicesOpen }]}>
								<ul>
									{#each item.children as child (child.href)}
										<li>
											<a
												href={child.href}
												aria-current={isCurrent(child.href) ? 'page' : undefined}
											>
												<span class="d-title">{child.label}</span>
												<span class="d-blurb">{child.blurb}</span>
											</a>
										</li>
									{/each}
									<li class="d-all">
										<a href={item.href}>All services →</a>
									</li>
								</ul>
							</div>
						{:else}
							<a
								class={['nav-link', { current: isCurrent(item.href) }]}
								href={item.href}
								aria-current={isCurrent(item.href) ? 'page' : undefined}
							>
								{item.label}
							</a>
						{/if}
					</li>
				{/each}
			</ul>

			<a
				class="btn btn-primary"
				href={site.booking.headwayUrl}
				target="_blank"
				rel="noopener noreferrer"
			>
				{site.booking.headwayLabel}
			</a>
		</nav>

		<button
			type="button"
			class="toggle"
			aria-expanded={menuOpen}
			aria-controls="mobile-menu"
			onclick={() => (menuOpen = !menuOpen)}
		>
			<span class="visually-hidden">{menuOpen ? 'Close menu' : 'Open menu'}</span>
			<span class={['bars', { x: menuOpen }]} aria-hidden="true">
				<span></span><span></span><span></span>
			</span>
		</button>
	</div>
</header>

{#if menuOpen}
	<div class="scrim" onclick={() => (menuOpen = false)} aria-hidden="true"></div>
{/if}

<nav
	id="mobile-menu"
	class={['mobile', { open: menuOpen }]}
	style="--bar-bottom: {headerHeight}px"
	aria-label="Main"
>
	<ul>
		{#each nav as item (item.href)}
			<li>
				<a href={item.href} class={{ current: sectionCurrent(item) }}>{item.label}</a>
				{#if item.children}
					<ul class="sub">
						{#each item.children as child (child.href)}
							<li>
								<a href={child.href} class={{ current: isCurrent(child.href) }}>{child.label}</a>
							</li>
						{/each}
					</ul>
				{/if}
			</li>
		{/each}
	</ul>
	<a
		class="btn btn-primary full"
		href={site.booking.headwayUrl}
		target="_blank"
		rel="noopener noreferrer"
	>
		{site.booking.headwayLabel}
	</a>
	<a class="btn btn-secondary full" href={site.contact.phoneHref}>
		Call {site.contact.phone}
	</a>
</nav>

<style>
	.skip {
		position: absolute;
		top: -100px;
		left: var(--space-s);
		z-index: 100;
		padding: var(--space-2xs) var(--space-s);
		background: var(--everteal);
		color: var(--oatmeal);
		border-radius: 0 0 var(--radius-m) var(--radius-m);
		text-decoration: none;
		transition: top 0.2s var(--ease);
	}

	.skip:focus {
		top: 0;
	}

	.header {
		/*
		 * Phone sizing, and the floor for everything else. The logo stays small
		 * here at every scroll position: there isn't the vertical room to give
		 * it away, and a header that resizes under your thumb is distracting.
		 * --bar-pad guarantees breathing room above and below the lockup at
		 * every size, so the logo never touches the header's edges.
		 */
		--logo-h: 40px;
		--bar-pad: var(--space-2xs);

		position: sticky;
		top: 0;
		z-index: 50;
		background: rgb(244 239 232 / 0.88);
		backdrop-filter: blur(12px);
		border-bottom: 1px solid var(--border);
		transition: box-shadow 0.3s var(--ease);
	}

	/* From tablet up there's room to open up at the top of the page. */
	@media (min-width: 48rem) {
		.header {
			--logo-h: 62px;
			--bar-pad: var(--space-s);
		}

		.header.compact {
			--logo-h: 40px;
			--bar-pad: var(--space-2xs);
		}
	}

	@media (min-width: 64rem) {
		.header {
			--logo-h: 76px;
			--bar-pad: var(--space-m);
		}

		.header.compact {
			--logo-h: 44px;
			--bar-pad: var(--space-2xs);
		}
	}

	/* A soft lift once the page is scrolled, to separate it from the content. */
	.header.compact {
		box-shadow: 0 1px 12px rgb(27 44 49 / 0.07);
	}

	.bar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-m);
		/* Height follows the logo plus its padding, so the two never disagree. */
		min-height: calc(var(--logo-h) + var(--bar-pad) * 2);
		padding-block: var(--bar-pad);
		transition:
			min-height 0.3s var(--ease),
			padding-block 0.3s var(--ease);
	}

	.brand {
		flex-shrink: 0;
		line-height: 0;
	}

	/*
	 * Size the lockup by height, not width: the logo is wider than it is tall,
	 * so a width that looks right on desktop makes the bar taller than the
	 * header on a phone.
	 */
	.brand :global(img) {
		width: auto;
		height: var(--logo-h);
		transition: height 0.3s var(--ease);
	}

	/* ---- Desktop nav ---- */

	.desktop {
		display: none;
		align-items: center;
		gap: var(--space-m);
	}

	@media (min-width: 64rem) {
		.desktop {
			display: flex;
		}
	}

	.nav-list {
		display: flex;
		align-items: center;
		gap: var(--space-3xs);
		list-style: none;
		margin: 0;
		padding: 0;
	}

	.nav-item {
		position: relative;
	}

	.nav-link {
		display: inline-flex;
		align-items: center;
		gap: 0.35em;
		padding: var(--space-2xs) var(--space-xs);
		border: 0;
		background: none;
		border-radius: var(--radius-s);
		font-family: var(--font-body);
		font-size: var(--fs-sm);
		font-weight: 500;
		color: var(--everteal);
		text-decoration: none;
		cursor: pointer;
		transition: color 0.18s var(--ease);
	}

	.nav-link:hover,
	.nav-link.current {
		color: var(--tidepool);
	}

	.nav-link.current {
		text-decoration: underline;
		text-decoration-color: var(--seafoam);
		text-decoration-thickness: 2px;
		text-underline-offset: 0.4em;
	}

	.chev {
		width: 9px;
		height: 6px;
		transition: transform 0.2s var(--ease);
	}

	.nav-link[aria-expanded='true'] .chev {
		transform: rotate(180deg);
	}

	.dropdown {
		position: absolute;
		top: calc(100% + 6px);
		left: 50%;
		translate: -50% 0;
		width: 340px;
		padding: var(--space-2xs);
		background: var(--bg-raised);
		border: 1px solid var(--border);
		border-radius: var(--radius-l);
		box-shadow: var(--shadow-m);
		opacity: 0;
		visibility: hidden;
		transform: translateY(-6px);
		transition:
			opacity 0.18s var(--ease),
			transform 0.18s var(--ease),
			visibility 0.18s;
	}

	.dropdown.open {
		opacity: 1;
		visibility: visible;
		transform: translateY(0);
	}

	.dropdown ul {
		list-style: none;
		margin: 0;
		padding: 0;
	}

	.dropdown a {
		display: block;
		padding: var(--space-xs);
		border-radius: var(--radius-m);
		text-decoration: none;
		transition: background-color 0.15s var(--ease);
	}

	.dropdown a:hover {
		background: var(--bg-sunken);
	}

	.d-title {
		display: block;
		font-size: var(--fs-sm);
		font-weight: 500;
		color: var(--everteal);
	}

	.d-blurb {
		display: block;
		margin-top: 2px;
		font-size: var(--fs-xs);
		line-height: 1.4;
		color: var(--text-muted);
	}

	.d-all {
		border-top: 1px solid var(--border);
		margin-top: var(--space-3xs);
		padding-top: var(--space-3xs);
	}

	.d-all a {
		font-size: var(--fs-xs);
		font-weight: 500;
		color: var(--tidepool);
	}

	/* ---- Mobile ---- */

	.toggle {
		display: grid;
		place-items: center;
		width: 44px;
		height: 44px;
		margin-right: -10px;
		border: 0;
		background: none;
		color: var(--everteal);
		cursor: pointer;
	}

	@media (min-width: 64rem) {
		.toggle {
			display: none;
		}
	}

	.bars {
		display: grid;
		gap: 5px;
		width: 22px;
	}

	.bars span {
		height: 2px;
		background: currentColor;
		border-radius: 2px;
		transition:
			transform 0.22s var(--ease),
			opacity 0.15s var(--ease);
	}

	.bars.x span:nth-child(1) {
		transform: translateY(7px) rotate(45deg);
	}

	.bars.x span:nth-child(2) {
		opacity: 0;
	}

	.bars.x span:nth-child(3) {
		transform: translateY(-7px) rotate(-45deg);
	}

	.scrim {
		position: fixed;
		inset: 0;
		z-index: 40;
		background: rgb(27 44 49 / 0.35);
	}

	.mobile {
		position: fixed;
		inset: var(--bar-bottom) 0 auto;
		z-index: 45;
		max-height: calc(100dvh - var(--bar-bottom));
		overflow-y: auto;
		padding: var(--space-m) var(--space-m) var(--space-l);
		background: var(--bg);
		border-bottom: 1px solid var(--border);
		box-shadow: var(--shadow-m);
		transform: translateY(-12px);
		opacity: 0;
		visibility: hidden;
		transition:
			opacity 0.2s var(--ease),
			transform 0.2s var(--ease),
			visibility 0.2s;
	}

	.mobile.open {
		opacity: 1;
		visibility: visible;
		transform: translateY(0);
	}

	@media (min-width: 64rem) {
		.mobile,
		.scrim {
			display: none;
		}
	}

	.mobile ul {
		list-style: none;
		margin: 0 0 var(--space-m);
		padding: 0;
	}

	.mobile > ul > li {
		border-bottom: 1px solid var(--border);
	}

	.mobile > ul > li > a {
		display: block;
		padding: var(--space-xs) 0;
		font-family: var(--font-display);
		font-size: var(--fs-h4);
		color: var(--everteal);
		text-decoration: none;
	}

	.mobile .sub {
		margin: 0 0 var(--space-xs);
		padding-left: var(--space-s);
		border-left: 2px solid var(--sea-glass);
	}

	.mobile .sub li {
		border: 0;
	}

	.mobile .sub a {
		display: block;
		padding: var(--space-3xs) 0;
		font-size: var(--fs-sm);
		color: var(--text-muted);
		text-decoration: none;
	}

	.mobile a.current {
		color: var(--tidepool);
	}

	.full {
		display: flex;
		width: 100%;
		margin-bottom: var(--space-2xs);
	}
</style>
