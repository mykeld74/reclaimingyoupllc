<script lang="ts">
	import { untrack } from 'svelte';
	import { Editor } from '@tiptap/core';
	import StarterKit from '@tiptap/starter-kit';
	import Image from '@tiptap/extension-image';
	import Placeholder from '@tiptap/extension-placeholder';
	import { uploadImage } from '#lib/upload.ts';

	type Props = {
		/** The post body as HTML. */
		value: string;
		onchange: (html: string) => void;
		onerror?: (message: string) => void;
		onbusy?: (busy: boolean) => void;
		placeholder?: string;
	};

	let { value, onchange, onerror, onbusy, placeholder = 'Start writing…' }: Props = $props();

	let host = $state<HTMLDivElement | null>(null);
	let linkBarOpen = $state(false);
	let linkValue = $state('');
	let linkInput = $state<HTMLInputElement | null>(null);

	/**
	 * The editor is deliberately NOT `$state`. ProseMirror keeps a large mutable
	 * object graph internally, and wrapping it in a reactive proxy breaks it.
	 * `tick` is bumped on every transaction instead, purely so the toolbar's
	 * active states re-evaluate.
	 */
	let editor: Editor | null = null;
	let tick = $state(0);

	/** The last HTML this component emitted, so we can ignore the echo back. */
	let lastEmitted = '';

	/** The last value pushed *into* the editor, so it is never applied twice. */
	let lastApplied = '';

	/**
	 * Build the editor once per host element.
	 *
	 * Everything the constructor reads — `value`, `placeholder`, the callbacks —
	 * is read inside `untrack`. Without it the effect would depend on `value`,
	 * and since every keystroke emits a new value through `onchange`, the editor
	 * would be destroyed and rebuilt on each character: the caret would vanish,
	 * focus would land on `<body>`, and the next thing typed would go nowhere.
	 */
	$effect(() => {
		const element = host;
		if (!element) return;

		const instance = untrack(
			() =>
				new Editor({
					element,
					extensions: [
						StarterKit.configure({
							// Post bodies start at h2 — the page template owns the h1.
							heading: { levels: [2, 3, 4] },
							link: {
								openOnClick: false,
								autolink: true,
								HTMLAttributes: { rel: 'noopener noreferrer' }
							}
						}),
						Image.configure({
							HTMLAttributes: { loading: 'lazy', decoding: 'async' }
						}),
						Placeholder.configure({ placeholder })
					],
					content: value || '',
					editorProps: {
						attributes: {
							// Same class the published post uses, so the editor really is
							// what the reader gets rather than an approximation.
							class: 'rich editor-surface',
							spellcheck: 'true'
						},
						handleDrop: (_view, event) => consumeImage(event.dataTransfer?.files),
						handlePaste: (_view, event) => {
							const files = Array.from(event.clipboardData?.items ?? [])
								.filter((i) => i.kind === 'file' && i.type.startsWith('image/'))
								.map((i) => i.getAsFile())
								.filter((f): f is File => Boolean(f));
							return consumeImage(files);
						}
					},
					onUpdate: ({ editor: e }) => {
						lastEmitted = e.getHTML();
						onchange(lastEmitted);
					},
					onTransaction: () => {
						/*
						 * `untrack` matters here. `setContent` below fires this
						 * synchronously from inside an effect, and `tick++` reads
						 * `tick` before writing it — so without untracking, that
						 * effect gains a dependency on a value it also writes and
						 * Svelte tears down with effect_update_depth_exceeded.
						 */
						untrack(() => {
							tick++;
						});
					}
				})
		);

		editor = instance;
		// The constructor already took this content; don't re-apply it on mount.
		lastApplied = untrack(() => value ?? '');

		return () => {
			instance.destroy();
			editor = null;
		};
	});

	/**
	 * Accept content the parent set from outside (loading a different post, or
	 * a save that rewrote the body), while ignoring our own `onchange` echo —
	 * calling setContent on every keystroke would reset the cursor to the top.
	 *
	 * Comparing against `editor.getHTML()` is not enough on its own: TipTap
	 * normalises what it is given, so stored HTML and the editor's own
	 * serialisation rarely match character for character and the guard would
	 * never hold — it would re-apply the content on every run. Remembering
	 * what was last applied makes this idempotent whatever normalisation does.
	 */
	$effect(() => {
		const next = value ?? '';
		if (!editor) return;
		if (next === lastEmitted || next === lastApplied) return;

		lastApplied = next;
		editor.commands.setContent(next, { emitUpdate: false });
	});

	/** Uploads dropped or pasted images. Returns true if it handled the event. */
	function consumeImage(files: FileList | File[] | null | undefined): boolean {
		const images = Array.from(files ?? []).filter((f) => f.type.startsWith('image/'));
		if (images.length === 0) return false;

		void (async () => {
			onbusy?.(true);
			try {
				for (const file of images) {
					const { url } = await uploadImage(file);
					editor?.chain().focus().setImage({ src: url, alt: '' }).run();
				}
			} catch (error) {
				onerror?.(error instanceof Error ? error.message : 'Upload failed.');
			} finally {
				onbusy?.(false);
			}
		})();

		return true; // tell ProseMirror not to also insert the raw file
	}

	/**
	 * Stop a toolbar button taking focus from the editor.
	 *
	 * Without this, mousedown moves focus to the button: the command still runs
	 * against the document, so the button lights up, but the caret is gone and
	 * whatever the writer types next goes nowhere. Preventing the default keeps
	 * the selection exactly where it was.
	 */
	function keepFocus(event: MouseEvent) {
		event.preventDefault();
	}

	function pickImage(event: Event) {
		const input = event.currentTarget as HTMLInputElement;
		consumeImage(input.files);
		input.value = '';
	}

	function openLinkBar() {
		if (!editor) return;
		linkValue = (editor.getAttributes('link').href as string) ?? '';
		linkBarOpen = true;
		requestAnimationFrame(() => linkInput?.focus());
	}

	function applyLink() {
		if (!editor) return;
		const href = linkValue.trim();
		const chain = editor.chain().focus().extendMarkRange('link');

		if (!href) {
			chain.unsetLink().run();
		} else {
			// A bare domain without a scheme would resolve relative to the site.
			const url = /^(https?:|mailto:|tel:|\/)/i.test(href) ? href : `https://${href}`;
			chain.setLink({ href: url }).run();
		}

		linkBarOpen = false;
		linkValue = '';
	}

	type ActiveMap = {
		bold: boolean;
		italic: boolean;
		h2: boolean;
		h3: boolean;
		quote: boolean;
		bullet: boolean;
		ordered: boolean;
		link: boolean;
	};

	const NONE_ACTIVE: ActiveMap = {
		bold: false,
		italic: false,
		h2: false,
		h3: false,
		quote: false,
		bullet: false,
		ordered: false,
		link: false
	};

	// `tick` is read so every button re-evaluates after each transaction. The
	// editor itself isn't reactive, so this is the only dependency available.
	const active = $derived.by((): ActiveMap => {
		void tick;
		const e = editor;
		if (!e) return NONE_ACTIVE;
		return {
			bold: e.isActive('bold'),
			italic: e.isActive('italic'),
			h2: e.isActive('heading', { level: 2 }),
			h3: e.isActive('heading', { level: 3 }),
			quote: e.isActive('blockquote'),
			bullet: e.isActive('bulletList'),
			ordered: e.isActive('orderedList'),
			link: e.isActive('link')
		};
	});

	type Tool = { id: keyof ActiveMap; label: string; title: string; run: () => void };

	const tools = $derived.by((): Tool[] => {
		void tick;
		const e = editor;
		const chain = () => e!.chain().focus();
		return [
			{ id: 'bold', label: 'B', title: 'Bold (⌘B)', run: () => chain().toggleBold().run() },
			{ id: 'italic', label: 'I', title: 'Italic (⌘I)', run: () => chain().toggleItalic().run() },
			{
				id: 'h2',
				label: 'H2',
				title: 'Heading',
				run: () => chain().toggleHeading({ level: 2 }).run()
			},
			{
				id: 'h3',
				label: 'H3',
				title: 'Subheading',
				run: () => chain().toggleHeading({ level: 3 }).run()
			},
			{ id: 'quote', label: '“ ”', title: 'Quote', run: () => chain().toggleBlockquote().run() },
			{
				id: 'bullet',
				label: '•',
				title: 'Bullet list',
				run: () => chain().toggleBulletList().run()
			},
			{
				id: 'ordered',
				label: '1.',
				title: 'Numbered list',
				run: () => chain().toggleOrderedList().run()
			}
		];
	});
</script>

<div class="wrap">
	<div class="toolbar" role="toolbar" aria-label="Formatting">
		{#each tools as tool (tool.label)}
			<button
				type="button"
				title={tool.title}
				aria-label={tool.title}
				aria-pressed={active[tool.id] ?? false}
				class={[{ on: active[tool.id], bold: tool.id === 'bold', italic: tool.id === 'italic' }]}
				onmousedown={keepFocus}
				onclick={tool.run}
			>
				{tool.label}
			</button>
		{/each}

		<button
			type="button"
			title="Link (⌘K)"
			aria-label="Link"
			aria-pressed={active.link ?? false}
			class={[{ on: active.link }]}
			onmousedown={keepFocus}
			onclick={openLinkBar}
		>
			🔗
		</button>

		<span class="divider" aria-hidden="true"></span>

		<label class="upload" title="Insert an image">
			<input type="file" accept="image/*" multiple onchange={pickImage} />
			<span>Image</span>
		</label>

		<span class="tip">Drag or paste images straight in</span>
	</div>

	{#if linkBarOpen}
		<div class="linkbar">
			<input
				bind:this={linkInput}
				bind:value={linkValue}
				type="text"
				placeholder="https://example.com — leave empty to remove"
				onkeydown={(e) => {
					if (e.key === 'Enter') {
						e.preventDefault();
						applyLink();
					} else if (e.key === 'Escape') {
						e.preventDefault();
						linkBarOpen = false;
					}
				}}
			/>
			<button type="button" class="btn btn-primary sm" onclick={applyLink}>Apply</button>
			<button type="button" class="btn btn-secondary sm" onclick={() => (linkBarOpen = false)}>
				Cancel
			</button>
		</div>
	{/if}

	<div class="surface" bind:this={host}></div>
</div>

<style>
	.wrap {
		border: 1px solid var(--border);
		border-radius: var(--radius-m);
		background: var(--bg-raised);
		overflow: hidden;
	}

	.toolbar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 2px;
		padding: var(--space-3xs) var(--space-2xs);
		border-bottom: 1px solid var(--border);
		background: var(--bg-sunken);
	}

	.toolbar button,
	.upload span {
		display: inline-grid;
		place-items: center;
		min-width: 2rem;
		height: 1.9rem;
		padding-inline: 0.5em;
		border: 0;
		border-radius: var(--radius-s);
		background: none;
		font: inherit;
		font-size: var(--fs-xs);
		color: var(--spruce);
		cursor: pointer;
		transition: background-color 0.12s var(--ease);
	}

	.toolbar button:hover,
	.upload:hover span {
		background: var(--driftwood);
		color: var(--everteal);
	}

	.toolbar button.on {
		background: var(--sea-glass);
		color: #1c4a4c;
	}

	.bold {
		font-weight: 700;
	}

	.italic {
		font-style: italic;
	}

	.divider {
		width: 1px;
		height: 1.1rem;
		margin-inline: var(--space-3xs);
		background: var(--border-strong);
	}

	.upload input {
		position: absolute;
		width: 1px;
		height: 1px;
		opacity: 0;
	}

	.upload:focus-within span {
		outline: 2px solid var(--tidepool);
		outline-offset: 2px;
	}

	.tip {
		margin-left: auto;
		padding-right: var(--space-2xs);
		font-size: var(--fs-xs);
		color: var(--text-muted);
	}

	@media (max-width: 44rem) {
		.tip {
			display: none;
		}
	}

	.linkbar {
		display: flex;
		gap: var(--space-2xs);
		padding: var(--space-2xs);
		border-bottom: 1px solid var(--border);
		background: var(--bg);
	}

	.linkbar input {
		flex: 1;
		min-width: 0;
		padding: 0.45em 0.7em;
		border: 1px solid var(--border-strong);
		border-radius: var(--radius-m);
		font: inherit;
		font-size: var(--fs-sm);
	}

	.surface {
		min-height: 58vh;
		max-height: 72vh;
		overflow-y: auto;
	}

	/*
	 * `:global` because ProseMirror owns this element — it's created at runtime
	 * and never passes through Svelte's compiler, so a scoped selector would
	 * never match it.
	 */
	.surface :global(.editor-surface) {
		padding: var(--space-l) var(--space-xl);
		min-height: 58vh;
		outline: none;
	}

	.surface :global(.editor-surface > *:first-child) {
		margin-top: 0;
	}

	/* Placeholder text for an empty document. */
	.surface :global(.editor-surface p.is-editor-empty:first-child::before) {
		content: attr(data-placeholder);
		float: left;
		height: 0;
		pointer-events: none;
		color: var(--driftwood);
	}

	.surface :global(.editor-surface img) {
		cursor: default;
	}

	.surface :global(.editor-surface img.ProseMirror-selectednode) {
		outline: 3px solid var(--tidepool);
		outline-offset: 2px;
	}
</style>
