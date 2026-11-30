import { pgTable, serial, text, timestamp, boolean, integer, index } from 'drizzle-orm/pg-core';

export const post = pgTable(
	'post',
	{
		id: serial('id').primaryKey(),
		slug: text('slug').notNull().unique(),
		title: text('title').notNull(),
		/** Short teaser for cards, search results and social previews. */
		excerpt: text('excerpt').notNull().default(''),
		/** Markdown source, the canonical copy. Rendered to HTML on read. */
		body: text('body').notNull().default(''),
		/** Reference to `image.id`, used as the card and social image. */
		coverImageId: text('cover_image_id'),
		coverAlt: text('cover_alt').notNull().default(''),
		published: boolean('published').notNull().default(false),
		/**
		 * When the post goes live. A future date keeps it off the site until then,
		 * which is how scheduling works — no cron needed.
		 */
		publishedAt: timestamp('published_at', { withTimezone: true }),
		/** Optional per-post SEO overrides; falls back to title/excerpt. */
		metaTitle: text('meta_title'),
		metaDescription: text('meta_description'),
		createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
		updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow()
	},
	(t) => [index('post_published_idx').on(t.published, t.publishedAt)]
);

/**
 * Uploaded images live in Postgres rather than on disk, because Netlify's
 * functions have no persistent filesystem. They're served from /img/[id] with
 * an immutable cache header, so each one is fetched from the database once.
 */
export const image = pgTable('image', {
	id: text('id').primaryKey(),
	filename: text('filename').notNull(),
	mimeType: text('mime_type').notNull(),
	width: integer('width'),
	height: integer('height'),
	byteSize: integer('byte_size').notNull(),
	data: text('data').notNull(), // base64
	createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow()
});

export type Post = typeof post.$inferSelect;
export type NewPost = typeof post.$inferInsert;
export type Image = typeof image.$inferSelect;

export * from './auth.schema';
