import { error, fail, redirect } from '@sveltejs/kit';
import { db } from '#lib/server/db/index.ts';
import { post } from '#lib/server/db/schema.ts';
import { eq } from 'drizzle-orm';
import { getById, uniqueSlug, slugify } from '#lib/server/posts.ts';
import { excerptFrom, toEditorHtml } from '#lib/post-body.ts';
import type { Actions, PageServerLoad } from './$types';

const BLANK = {
	id: 0,
	slug: '',
	title: '',
	excerpt: '',
	body: '',
	coverImageId: null,
	coverAlt: '',
	published: false,
	publishedAt: null,
	metaTitle: null,
	metaDescription: null,
	createdAt: new Date(),
	updatedAt: new Date()
};

export const load: PageServerLoad = async ({ params }) => {
	if (params.id === 'new') return { post: BLANK, isNew: true };

	const id = Number(params.id);
	if (!Number.isInteger(id)) error(404, 'Not found');

	const found = await getById(id);
	if (!found) error(404, 'That post no longer exists.');

	/*
	 * Hand the editor HTML, always.
	 *
	 * Posts written before the switch to the rich text editor are stored as
	 * markdown. Loading that straight into the editor would show the raw
	 * syntax — literal `##` and asterisks — and the first save would persist
	 * that mangled text over a live post. Converting on the way in means a
	 * legacy post opens correctly and is quietly upgraded to HTML the first
	 * time it's saved. `toEditorHtml` passes HTML through untouched, so posts
	 * already in the new format are unaffected — and unlike `renderBody` it
	 * adds no heading ids, which the editor would never reproduce and would
	 * therefore read as an unsaved change on every load.
	 */
	return {
		post: { ...found, body: toEditorHtml(found.body) },
		isNew: false
	};
};

/** FormData entries are `string | File`; only strings are meaningful here. */
function str(form: FormData, key: string): string {
	const value = form.get(key);
	return typeof value === 'string' ? value.trim() : '';
}

/**
 * `datetime-local` gives a wall-clock string with no zone. The practice is in
 * Colorado, so interpret it there rather than in whatever zone the server
 * happens to run in — otherwise a post scheduled for 9am goes live at 2am.
 */
function parseDenverDateTime(value: string): Date | null {
	if (!value) return null;
	const match = value.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);
	if (!match) return null;
	const [, y, mo, d, h, mi] = match.map(Number);

	// Denver is UTC-7 (MDT) or UTC-6 (MST). Probe with a guess, then correct.
	const guess = Date.UTC(y, mo - 1, d, h, mi);
	const offset = denverOffsetMinutes(new Date(guess));
	return new Date(guess + offset * 60_000);
}

function denverOffsetMinutes(at: Date): number {
	const parts = new Intl.DateTimeFormat('en-US', {
		timeZone: 'America/Denver',
		timeZoneName: 'shortOffset'
	}).formatToParts(at);
	const name = parts.find((p) => p.type === 'timeZoneName')?.value ?? 'GMT-7';
	const m = name.match(/GMT([+-])(\d{1,2})(?::(\d{2}))?/);
	if (!m) return 420;
	const sign = m[1] === '-' ? 1 : -1;
	return sign * (Number(m[2]) * 60 + Number(m[3] ?? 0));
}

export const actions: Actions = {
	save: async ({ request, params }) => {
		const form = await request.formData();

		const title = str(form, 'title');
		const body = str(form, 'body');
		const published = form.get('published') === 'on';
		const requestedSlug = str(form, 'slug');
		const coverImageId = str(form, 'coverImageId') || null;

		if (!title) {
			return fail(400, { message: 'Give the post a title before saving.' });
		}

		const isNew = params.id === 'new';
		const id = isNew ? undefined : Number(params.id);

		const slug = await uniqueSlug(requestedSlug || title, id);

		// An empty publish date on a published post means "now".
		let publishedAt = parseDenverDateTime(str(form, 'publishedAt'));
		if (published && !publishedAt) publishedAt = new Date();

		const values = {
			title,
			slug,
			body,
			published,
			publishedAt,
			coverImageId,
			coverAlt: str(form, 'coverAlt'),
			excerpt: str(form, 'excerpt') || excerptFrom(body),
			metaTitle: str(form, 'metaTitle') || null,
			metaDescription: str(form, 'metaDescription') || null,
			updatedAt: new Date()
		};

		try {
			if (isNew) {
				const [created] = await db.insert(post).values(values).returning({ id: post.id });
				redirect(303, `/admin/posts/${created.id}?saved=1`);
			}
			await db.update(post).set(values).where(eq(post.id, id!));
		} catch (err) {
			// `redirect` throws by design — don't swallow it.
			if (err instanceof Response || (err as { status?: number })?.status === 303) throw err;
			console.error('[admin] save failed:', err);
			return fail(500, { message: 'Could not save. Check the database connection.' });
		}

		return { saved: true, slug };
	},

	delete: async ({ params }) => {
		const id = Number(params.id);
		if (!Number.isInteger(id)) return fail(400, { message: 'Nothing to delete.' });

		try {
			await db.delete(post).where(eq(post.id, id));
		} catch (err) {
			console.error('[admin] delete failed:', err);
			return fail(500, { message: 'Could not delete that post.' });
		}

		redirect(303, '/admin');
	},

	/** Used by the editor's "suggest" button next to the slug field. */
	slugify: async ({ request }) => {
		const form = await request.formData();
		return { suggestion: slugify(str(form, 'title')) };
	}
};
