import { db } from './db/index.ts';
import { post, type Post } from './db/schema.ts';
import { and, desc, eq, lte, or, isNull, ne } from 'drizzle-orm';
import { dev } from '$app/env';

/**
 * The marketing pages must render whether or not a database is reachable.
 * A therapy practice losing its homepage because Neon is asleep, or because
 * DATABASE_URL hasn't been filled in yet, is a worse outcome than a blog
 * index that is briefly empty. Every read goes through here.
 */
async function safely<T>(label: string, run: () => Promise<T>, fallback: T): Promise<T> {
	try {
		return await run();
	} catch (error) {
		console.error(`[posts] ${label} failed:`, error instanceof Error ? error.message : error);
		if (dev) console.error(error);
		return fallback;
	}
}

/** A post is live when it's published and its publish date has arrived. */
function isLive() {
	return and(
		eq(post.published, true),
		or(isNull(post.publishedAt), lte(post.publishedAt, new Date()))
	);
}

export function listPublished(limit?: number): Promise<Post[]> {
	return safely(
		'listPublished',
		() => {
			const q = db
				.select()
				.from(post)
				.where(isLive())
				.orderBy(desc(post.publishedAt), desc(post.createdAt));
			return limit ? q.limit(limit) : q;
		},
		[]
	);
}

export function getPublished(slug: string): Promise<Post | undefined> {
	return safely(
		'getPublished',
		async () => {
			const [row] = await db
				.select()
				.from(post)
				.where(and(eq(post.slug, slug), isLive()))
				.limit(1);
			return row;
		},
		undefined
	);
}

/** Up to `limit` other live posts, newest first — for "keep reading". */
export function listRelated(excludeSlug: string, limit = 2): Promise<Post[]> {
	return safely(
		'listRelated',
		() =>
			db
				.select()
				.from(post)
				.where(and(isLive(), ne(post.slug, excludeSlug)))
				.orderBy(desc(post.publishedAt), desc(post.createdAt))
				.limit(limit),
		[]
	);
}

/* ---------- Admin reads (every post, including drafts) ---------- */

export function listAll(): Promise<Post[]> {
	return safely('listAll', () => db.select().from(post).orderBy(desc(post.updatedAt)), []);
}

export async function getById(id: number): Promise<Post | undefined> {
	const [row] = await db.select().from(post).where(eq(post.id, id)).limit(1);
	return row;
}

export async function slugExists(slug: string, exceptId?: number): Promise<boolean> {
	const rows = await db.select({ id: post.id }).from(post).where(eq(post.slug, slug)).limit(1);
	return rows.length > 0 && rows[0].id !== exceptId;
}

export function slugify(input: string): string {
	return input
		.toLowerCase()
		.trim()
		.replace(/['’]/g, '')
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-+|-+$/g, '')
		.slice(0, 80);
}

/** Appends -2, -3 … until the slug is free. */
export async function uniqueSlug(base: string, exceptId?: number): Promise<string> {
	const root = slugify(base) || 'post';
	let candidate = root;
	let n = 2;
	while (await slugExists(candidate, exceptId)) {
		candidate = `${root}-${n++}`;
	}
	return candidate;
}
