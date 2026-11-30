import { error } from '@sveltejs/kit';
import { db } from '#lib/server/db/index.ts';
import { image } from '#lib/server/db/schema.ts';
import { eq } from 'drizzle-orm';
import type { RequestHandler } from './$types';

/**
 * Serves an uploaded image out of Postgres.
 *
 * IDs are content-addressed and never reused, so the response is immutable and
 * a CDN or browser only ever has to fetch each one once.
 */
export const GET: RequestHandler = async ({ params, setHeaders }) => {
	const [row] = await db
		.select({ data: image.data, mimeType: image.mimeType, byteSize: image.byteSize })
		.from(image)
		.where(eq(image.id, params.id))
		.limit(1);

	if (!row) error(404, 'Image not found');

	setHeaders({
		'content-type': row.mimeType,
		'cache-control': 'public, max-age=31536000, immutable'
	});

	return new Response(Buffer.from(row.data, 'base64'));
};
