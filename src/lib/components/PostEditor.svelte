<script lang="ts">
	import { untrack } from 'svelte';
	import { enhance } from '$app/forms';
	import { beforeNavigate } from '$app/navigation';
	import { site } from '#lib/site.ts';
	import { excerptFrom, readingTime, toPlainText } from '#lib/post-body.ts';
	import { toLocalInput } from '#lib/date.ts';
	import { uploadImage } from '#lib/upload.ts';
	import RichTextEditor from '#lib/components/RichTextEditor.svelte';
	import type { Post } from '#lib/server/db/schema.ts';

	type Props = {
		post: Post;
		isNew: boolean;
		form: { message?: string } | null;
	};

	/**
	 * The parent keys this component on the post id, so switching posts gives a
	 * fresh instance rather than leaving the previous post's text in the fields.
	 */
	let { post, isNew, form }: Props = $props();

	/**
	 * Seeded from the server once, then owned by the browser while editing.
	 * `untrack` states the intent explicitly: these capture the opening values
	 * and must not follow later prop changes, or typing would fight the save.
	 */
	const seed = untrack(() => ({ ...post }));

	let title = $state(seed.title);
	let slug = $state(seed.slug);
	let excerpt = $state(seed.excerpt);
	let body = $state(seed.body);
	let coverImageId = $state(seed.coverImageId ?? '');
	let coverAlt = $state(seed.coverAlt);
	let published = $state(seed.published);
	let publishedAt = $state(toLocalInput(seed.publishedAt));
	let metaTitle = $state(seed.metaTitle ?? '');
	let metaDescription = $state(seed.metaDescription ?? '');

	let seoOpen = $state(false);
	let saving = $state(false);
	let uploading = $state(false);
	let uploadError = $state('');
	let justSaved = $state(false);

	const placeholderText =
		'Write here. Use the toolbar to format, and drag an image in to upload it.';

	/**
	 * Unsaved-work detection: compare the live fields against the last copy the
	 * server sent. `update()` re-runs the load function after a save, so the
	 * baseline re-derives itself and the indicator clears on its own.
	 */
	const snapshot = $derived(
		JSON.stringify([
			title,
			slug,
			excerpt,
			body,
			coverImageId,
			coverAlt,
			published,
			publishedAt,
			metaTitle,
			metaDescription
		])
	);

	const savedSnapshot = $derived(
		JSON.stringify([
			post.title,
			post.slug,
			post.excerpt,
			post.body,
			post.coverImageId ?? '',
			post.coverAlt,
			post.published,
			toLocalInput(post.publishedAt),
			post.metaTitle ?? '',
			post.metaDescription ?? ''
		])
	);

	const dirty = $derived(snapshot !== savedSnapshot);
	const minutes = $derived(readingTime(body));
	// Count the prose, not the markup the editor wraps it in.
	const words = $derived(toPlainText(body).split(/\s+/).filter(Boolean).length);
	const autoExcerpt = $derived(excerptFrom(body));

	const slugPreview = $derived(slug || slugFrom(title) || 'your-post');

	function slugFrom(value: string): string {
		return value
			.toLowerCase()
			.trim()
			.replace(/['’]/g, '')
			.replace(/[^a-z0-9]+/g, '-')
			.replace(/^-+|-+$/g, '')
			.slice(0, 80);
	}

	// Keep the slug in step with the title until it's been set by hand.
	let slugTouched = $state(Boolean(seed.slug));
	$effect(() => {
		if (!slugTouched) slug = slugFrom(title);
	});

	// Warn before losing unsaved edits.
	beforeNavigate(({ cancel, to }) => {
		if (!dirty || saving) return;
		if (to?.url.pathname === window.location.pathname) return;
		if (!confirm('You have unsaved changes. Leave this page?')) cancel();
	});

	$effect(() => {
		if (!dirty) return;
		const warn = (e: BeforeUnloadEvent) => e.preventDefault();
		window.addEventListener('beforeunload', warn);
		return () => window.removeEventListener('beforeunload', warn);
	});

	/** The cover image only. Body images are handled inside the editor. */
	async function uploadCover(file: File) {
		uploading = true;
		uploadError = '';
		try {
			coverImageId = (await uploadImage(file)).id;
		} catch (error) {
			uploadError = error instanceof Error ? error.message : 'Upload failed.';
		} finally {
			uploading = false;
		}
	}

	// Cmd/Ctrl+S saves, like every other editor.
	function onKeydown(event: KeyboardEvent) {
		if ((event.metaKey || event.ctrlKey) && event.key === 's') {
			event.preventDefault();
			(document.getElementById('post-form') as HTMLFormElement)?.requestSubmit();
		}
	}

	$effect(() => {
		if (!justSaved) return;
		const timer = setTimeout(() => (justSaved = false), 2600);
		return () => clearTimeout(timer);
	});
</script>

<svelte:head>
	<title>{isNew ? 'New post' : title || 'Edit post'} | {site.name}</title>
</svelte:head>

<svelte:window onkeydown={onKeydown} />

<form
	id="post-form"
	method="POST"
	action="?/save"
	use:enhance={() => {
		saving = true;
		return async ({ update, result }) => {
			await update({ reset: false });
			saving = false;

			if (result.type !== 'success') return;
			justSaved = true;

			// The server has the final say on these two: it de-duplicates the
			// slug, and fills in a publish date when one was left blank. Adopt
			// them, or the editor would keep claiming there are unsaved changes.
			slug = post.slug;
			publishedAt = toLocalInput(post.publishedAt);
		};
	}}
>
	<!-- Mirrors of the reactive state, so the server gets the live values. -->
	<input type="hidden" name="slug" value={slug} />
	<input type="hidden" name="body" value={body} />
	<input type="hidden" name="coverImageId" value={coverImageId} />
	<input type="hidden" name="excerpt" value={excerpt} />
	<input type="hidden" name="metaTitle" value={metaTitle} />
	<input type="hidden" name="metaDescription" value={metaDescription} />

	<header class="bar">
		<div class="bar-inner">
			<a class="back" href="/admin">← Posts</a>

			<div class="state">
				{#if saving}
					<span class="pill working">Saving…</span>
				{:else if justSaved}
					<span class="pill ok">Saved</span>
				{:else if dirty}
					<span class="pill dirty">Unsaved changes</span>
				{:else if !isNew}
					<span class="pill idle">All changes saved</span>
				{/if}
			</div>

			<div class="bar-actions">
				{#if !isNew && post.published}
					<a class="btn btn-secondary sm" href="/blog/{post.slug}" target="_blank" rel="noopener">
						View ↗
					</a>
				{/if}
				<button class="btn btn-primary sm" type="submit" disabled={saving}>
					{saving ? 'Saving…' : 'Save'}
				</button>
			</div>
		</div>
	</header>

	{#if form?.message}
		<p class="banner error" role="alert">{form.message}</p>
	{/if}

	<div class="layout">
		<!-- ---------- Main column ---------- -->
		<div class="main">
			<label class="title-field">
				<span class="visually-hidden">Title</span>
				<!-- svelte-ignore a11y_autofocus -->
				<input
					name="title"
					bind:value={title}
					placeholder="Post title"
					required
					autofocus={isNew}
				/>
			</label>

			<p class="permalink">
				{site.url}/blog/<strong>{slugPreview}</strong>
			</p>

			<p class="stats">
				{words} words · {minutes} min read{uploading ? ' · uploading image…' : ''}
			</p>

			<RichTextEditor
				value={body}
				onchange={(html: string) => (body = html)}
				onerror={(message: string) => (uploadError = message)}
				onbusy={(busy: boolean) => (uploading = busy)}
				placeholder={placeholderText}
			/>

			{#if uploadError}
				<p class="banner error" role="alert">{uploadError}</p>
			{/if}
		</div>

		<!-- ---------- Sidebar ---------- -->
		<aside class="side">
			<section class="panel">
				<h2>Publishing</h2>

				<label class="check">
					<input type="checkbox" name="published" bind:checked={published} />
					<span>Published</span>
				</label>

				<label class="field">
					<span>Publish date</span>
					<input type="datetime-local" name="publishedAt" bind:value={publishedAt} />
				</label>

				<p class="hint">
					{#if published && publishedAt && new Date(publishedAt) > new Date()}
						Scheduled — it will appear on the site at that time, on its own.
					{:else if published}
						Live on the site as soon as you save.
					{:else}
						Saved as a draft. Nothing is visible on the site.
					{/if}
				</p>
			</section>

			<section class="panel">
				<h2>Cover image</h2>

				{#if coverImageId}
					<img class="cover-preview" src="/img/{coverImageId}" alt="" />
					<button
						type="button"
						class="btn btn-secondary sm full"
						onclick={() => (coverImageId = '')}
					>
						Remove
					</button>
				{:else}
					<label class="drop">
						<input
							type="file"
							accept="image/*"
							onchange={(e: Event & { currentTarget: HTMLInputElement }) => {
								const file = e.currentTarget.files?.[0];
								if (file) void uploadCover(file);
								e.currentTarget.value = '';
							}}
						/>
						<span>{uploading ? 'Uploading…' : 'Choose an image'}</span>
						<small>Shown on cards and when the post is shared.</small>
					</label>
				{/if}

				{#if coverImageId}
					<label class="field">
						<span>Alt text</span>
						<input name="coverAlt" bind:value={coverAlt} placeholder="Describe the image" />
						<small>For screen readers, and shown if the image fails to load.</small>
					</label>
				{/if}
			</section>

			<section class="panel">
				<h2>Excerpt</h2>
				<textarea
					class="excerpt-input"
					bind:value={excerpt}
					rows="4"
					placeholder={autoExcerpt || 'A sentence or two for cards and previews.'}></textarea>
				<p class="hint">
					{#if excerpt}
						{excerpt.length} characters.
					{:else}
						Left blank, the first lines of the post are used.
					{/if}
				</p>
			</section>

			<section class="panel">
				<button type="button" class="disclosure" onclick={() => (seoOpen = !seoOpen)}>
					<h2>Search &amp; social</h2>
					<span aria-hidden="true">{seoOpen ? '−' : '+'}</span>
				</button>

				{#if seoOpen}
					<label class="field">
						<span>Slug</span>
						<input
							value={slug}
							oninput={(e) => {
								slugTouched = true;
								slug = e.currentTarget.value;
							}}
							placeholder="post-url"
						/>
						<small>Changing this breaks existing links to the post.</small>
					</label>

					<label class="field">
						<span>Meta title</span>
						<input bind:value={metaTitle} placeholder={title || 'Defaults to the post title'} />
					</label>

					<label class="field">
						<span>Meta description</span>
						<textarea bind:value={metaDescription} rows="3" placeholder="Defaults to the excerpt."
						></textarea>
					</label>
				{/if}
			</section>

			{#if !isNew}
				<section class="panel danger">
					<h2>Delete</h2>
					<p class="hint">This can't be undone.</p>
					<button
						type="submit"
						formaction="?/delete"
						class="btn btn-secondary sm full danger-btn"
						onclick={(e) => {
							if (!confirm(`Delete “${title}”? This can't be undone.`)) e.preventDefault();
						}}
					>
						Delete this post
					</button>
				</section>
			{/if}
		</aside>
	</div>
</form>

<style>
	form {
		display: contents;
	}

	.bar {
		position: sticky;
		top: 53px;
		z-index: 15;
		background: var(--bg-raised);
		border-bottom: 1px solid var(--border);
	}

	.bar-inner {
		display: flex;
		align-items: center;
		gap: var(--space-m);
		max-width: 86rem;
		margin-inline: auto;
		padding: var(--space-2xs) var(--space-m);
	}

	.back {
		font-size: var(--fs-sm);
		text-decoration: none;
		color: var(--text-muted);
	}

	.back:hover {
		color: var(--everteal);
	}

	.state {
		margin-right: auto;
	}

	.pill {
		display: inline-block;
		padding: 0.2em 0.7em;
		border-radius: var(--radius-pill);
		font-size: var(--fs-xs);
		font-weight: 500;
	}

	.pill.ok {
		background: var(--sea-glass);
		color: #1c4a4c;
	}

	.pill.dirty {
		background: #f0e2cd;
		color: #5c3a26;
	}

	.pill.working,
	.pill.idle {
		background: var(--bg-sunken);
		color: var(--text-muted);
	}

	.bar-actions {
		display: flex;
		gap: var(--space-2xs);
	}

	:global(.btn.sm) {
		padding: 0.55em 1.1em;
		font-size: var(--fs-xs);
	}

	.banner {
		max-width: 86rem;
		margin: var(--space-s) auto 0;
		padding: var(--space-xs) var(--space-s);
		border-radius: var(--radius-m);
		font-size: var(--fs-sm);
	}

	.error {
		background: #f6e9e4;
		border-left: 3px solid var(--adobe);
		color: #5c3a26;
	}

	.layout {
		display: grid;
		gap: var(--space-l);
		max-width: 86rem;
		margin-inline: auto;
		padding: var(--space-l) var(--space-m) var(--space-2xl);
		align-items: start;
	}

	@media (min-width: 64rem) {
		.layout {
			grid-template-columns: minmax(0, 1fr) 21rem;
			gap: var(--space-xl);
		}
	}

	/* ---- Main column ---- */

	.main {
		min-width: 0;
	}

	.title-field input {
		width: 100%;
		border: 0;
		background: none;
		padding: 0;
		font-family: var(--font-display);
		font-size: var(--fs-h2);
		line-height: 1.15;
		letter-spacing: var(--tracking-display);
		color: var(--everteal);
	}

	.title-field input::placeholder {
		color: var(--driftwood);
	}

	.permalink {
		font-size: var(--fs-xs);
		color: var(--text-muted);
		margin: var(--space-2xs) 0 var(--space-m);
		word-break: break-all;
	}

	.permalink strong {
		color: var(--tidepool);
	}

	/* Sits above the editor frame as a quiet status line. */
	.stats {
		margin: 0 0 var(--space-2xs);
		font-size: var(--fs-xs);
		color: var(--text-muted);
	}

	/* ---- Sidebar ---- */

	.side {
		display: grid;
		gap: var(--space-m);
	}

	.panel {
		padding: var(--space-m);
		background: var(--bg-raised);
		border: 1px solid var(--border);
		border-radius: var(--radius-l);
	}

	.panel h2 {
		font-family: var(--font-body);
		font-size: var(--fs-xs);
		font-weight: 500;
		letter-spacing: var(--tracking-label);
		text-transform: uppercase;
		color: var(--accent-warm);
		margin: 0 0 var(--space-s);
	}

	.disclosure {
		display: flex;
		align-items: center;
		justify-content: space-between;
		width: 100%;
		border: 0;
		background: none;
		padding: 0;
		cursor: pointer;
		color: var(--text-muted);
		font-size: var(--fs-base);
	}

	.disclosure h2 {
		margin: 0;
	}

	.check {
		display: flex;
		align-items: center;
		gap: var(--space-2xs);
		margin-bottom: var(--space-s);
		font-size: var(--fs-sm);
		font-weight: 500;
		cursor: pointer;
	}

	.check input {
		width: 1.05rem;
		height: 1.05rem;
		accent-color: var(--tidepool);
	}

	.field {
		display: grid;
		gap: var(--space-3xs);
		margin-top: var(--space-s);
	}

	.field > span {
		font-size: var(--fs-xs);
		font-weight: 500;
		color: var(--everteal);
	}

	.field input,
	.field textarea,
	.excerpt-input {
		width: 100%;
		padding: 0.55em 0.7em;
		border: 1px solid var(--border-strong);
		border-radius: var(--radius-m);
		background: var(--bg);
		font: inherit;
		font-size: var(--fs-sm);
		color: var(--text);
	}

	.field textarea,
	.excerpt-input {
		resize: vertical;
		line-height: 1.5;
	}

	.field small,
	.hint {
		font-size: var(--fs-xs);
		color: var(--text-muted);
		line-height: 1.45;
		margin: 0;
	}

	.hint {
		margin-top: var(--space-2xs);
	}

	.drop {
		display: grid;
		gap: var(--space-3xs);
		place-items: center;
		padding: var(--space-l) var(--space-s);
		border: 1px dashed var(--border-strong);
		border-radius: var(--radius-m);
		text-align: center;
		cursor: pointer;
		transition:
			border-color 0.15s var(--ease),
			background-color 0.15s var(--ease);
	}

	.drop:hover {
		border-color: var(--seafoam);
		background: var(--bg-sunken);
	}

	.drop input {
		position: absolute;
		width: 1px;
		height: 1px;
		opacity: 0;
	}

	.drop span {
		font-size: var(--fs-sm);
		font-weight: 500;
		color: var(--tidepool);
	}

	.drop small {
		font-size: var(--fs-xs);
		color: var(--text-muted);
	}

	.cover-preview {
		width: 100%;
		aspect-ratio: 16 / 9;
		object-fit: cover;
		border-radius: var(--radius-m);
		margin-bottom: var(--space-2xs);
	}

	.full {
		display: flex;
		width: 100%;
	}

	.danger h2 {
		color: #9a4a2c;
	}

	.danger-btn {
		margin-top: var(--space-2xs);
		color: #9a4a2c;
		border-color: #e0c4b6;
	}

	.danger-btn:hover {
		background: #f6e9e4;
		border-color: #9a4a2c;
		color: #9a4a2c;
	}
</style>
