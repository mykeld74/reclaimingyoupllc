import { marked } from 'marked';

/**
 * Post bodies are HTML, produced by the rich text editor in /admin.
 *
 * Markdown is still understood on the way out. The editor used to store
 * markdown, so anything written before the switch — including an unpublished
 * draft sitting in the database — keeps rendering correctly instead of
 * appearing as a wall of asterisks.
 *
 * TODO: remove the markdown path once no markdown bodies remain.
 *
 * This is not a date-based cleanup — it's safe only when every row has been
 * re-saved through the rich text editor, which rewrites it as HTML. Check
 * against the live database first:
 *
 *   select count(*) from post where body !~ '^\s*<';
 *
 * While that returns anything above zero, deleting this would render those
 * posts as raw markdown on the public site. When it reaches zero, the parts
 * to delete are: the `marked` import and its `marked.use(...)` renderer
 * config, `isHtml`, the markdown branch of `toPlainText` and `excerptFrom`,
 * and the `renderBody` fallback — then drop `marked` from package.json and
 * the conversion in src/routes/admin/posts/[id]/+page.server.ts.
 */

marked.setOptions({ gfm: true, breaks: false });

function slugifyHeading(text: string): string {
	return text
		.toLowerCase()
		.replace(/<[^>]+>/g, '')
		.replace(/[^\w\s-]/g, '')
		.trim()
		.replace(/\s+/g, '-');
}

marked.use({
	renderer: {
		heading({ tokens, depth }) {
			const text = this.parser.parseInline(tokens);
			// Bodies start at h2 — the page template already owns the h1.
			const level = Math.min(depth + 1, 6);
			return `<h${level} id="${slugifyHeading(text)}">${text}</h${level}>\n`;
		},
		link({ href, title, tokens }) {
			const text = this.parser.parseInline(tokens);
			const external = /^https?:\/\//i.test(href) && !href.includes('reclaimingyoupllc.com');
			const attrs = [
				`href="${href}"`,
				title ? `title="${title}"` : '',
				external ? 'target="_blank" rel="noopener noreferrer"' : ''
			]
				.filter(Boolean)
				.join(' ');
			return `<a ${attrs}>${text}</a>`;
		},
		image({ href, title, text }) {
			const attrs = [
				`src="${href}"`,
				`alt="${text ?? ''}"`,
				title ? `title="${title}"` : '',
				'loading="lazy"',
				'decoding="async"'
			]
				.filter(Boolean)
				.join(' ');
			return `<img ${attrs}>`;
		}
	}
});

/** A body that opens with a block-level tag came from the rich text editor. */
function isHtml(src: string): boolean {
	return /^\s*<(p|h[1-6]|ul|ol|blockquote|figure|img|hr|pre|div|table)\b/i.test(src);
}

/**
 * Give headings an id so sections can be linked to directly.
 *
 * The markdown renderer has always done this; the rich text editor doesn't
 * emit ids, so they're added on the way out instead. Any id already present
 * is left alone.
 */
function addHeadingIds(html: string): string {
	const used = new Set<string>();

	return html.replace(
		/<(h[2-6])([^>]*)>([\s\S]*?)<\/\1>/gi,
		(whole, tag: string, attrs: string, inner: string) => {
			if (/\sid\s*=/i.test(attrs)) return whole;

			const base = slugifyHeading(inner);
			if (!base) return whole;

			let id = base;
			for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
			used.add(id);

			return `<${tag}${attrs} id="${id}">${inner}</${tag}>`;
		}
	);
}

/**
 * HTML for the editor to load.
 *
 * Same markdown conversion as `renderBody`, but deliberately without the
 * heading ids. Those are a rendering concern: injecting them here would mean
 * the editor is handed markup it did not produce and will never reproduce, so
 * the unsaved-changes indicator would compare unequal forever and the editor
 * would claim a freshly loaded post had already been modified.
 */
export function toEditorHtml(src: string): string {
	const body = src ?? '';
	if (!body.trim()) return '';
	return isHtml(body) ? body : marked.parse(body, { async: false });
}

/** HTML for the public page, with heading ids for deep linking. */
export function renderBody(src: string): string {
	const body = toEditorHtml(src);
	if (!body) return '';
	return addHeadingIds(body);
}

const ENTITIES: Record<string, string> = {
	'&amp;': '&',
	'&lt;': '<',
	'&gt;': '>',
	'&quot;': '"',
	'&#39;': "'",
	'&nbsp;': ' ',
	'&mdash;': '—',
	'&ndash;': '–',
	'&hellip;': '…',
	'&rsquo;': '’',
	'&lsquo;': '‘',
	'&rdquo;': '”',
	'&ldquo;': '“'
};

/** Plain text from either format, for excerpts, counts and meta descriptions. */
export function toPlainText(src: string): string {
	let text = src ?? '';

	if (isHtml(text)) {
		text = text
			// Drop the contents of anything that isn't prose.
			.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, '')
			// Keep block boundaries as spaces so words don't run together.
			.replace(/<\/(p|h[1-6]|li|blockquote|div|tr)>/gi, ' ')
			.replace(/<br\s*\/?>/gi, ' ')
			.replace(/<[^>]+>/g, '')
			.replace(/&[a-z#0-9]+;/gi, (m) => ENTITIES[m.toLowerCase()] ?? ' ');
	} else {
		text = text
			.replace(/```[\s\S]*?```/g, '')
			.replace(/!\[[^\]]*\]\([^)]*\)/g, '')
			.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
			.replace(/^#{1,6}\s+/gm, '')
			.replace(/^>\s?/gm, '')
			.replace(/[*_`~]/g, '');
	}

	return text.replace(/\s+/g, ' ').trim();
}

export function excerptFrom(src: string, limit = 160): string {
	const body = src ?? '';

	// Headings run into the sentence after them — "…looks like competence. The
	// performance underneath You answer the email at 11pm." Prose alone reads
	// as prose.
	const prose = isHtml(body)
		? body.replace(/<h[1-6]\b[^>]*>[\s\S]*?<\/h[1-6]>/gi, ' ')
		: body.replace(/^#{1,6}\s+.*$/gm, '');

	const text = toPlainText(prose);
	if (text.length <= limit) return text;

	const cut = text.lastIndexOf(' ', limit);
	return text.slice(0, cut === -1 ? limit : cut).trimEnd() + '…';
}

/** 225 wpm, rounded up — close enough to be useful, never shown as precise. */
export function readingTime(src: string): number {
	const words = toPlainText(src).split(/\s+/).filter(Boolean).length;
	return Math.max(1, Math.round(words / 225));
}
