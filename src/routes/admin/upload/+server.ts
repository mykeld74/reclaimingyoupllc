import { error, json } from '@sveltejs/kit';
import { db } from '#lib/server/db/index.ts';
import { image } from '#lib/server/db/schema.ts';
import type { RequestHandler } from './$types';

const ALLOWED = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif'];

/**
 * 4 MB after the browser has already downscaled the file. This is a backstop
 * against a client that skips that step, not the expected path — images this
 * large shouldn't reach the database.
 */
const MAX_BYTES = 4 * 1024 * 1024;

export const POST: RequestHandler = async ({ request, locals }) => {
	// +server routes don't inherit the admin layout's guard, so check here too.
	if (!locals.user) error(401, 'Not signed in');

	const form = await request.formData();
	const file = form.get('file');

	if (!(file instanceof File)) error(400, 'No file received');
	if (!ALLOWED.includes(file.type)) {
		error(415, `That file type isn't supported. Use JPEG, PNG, WebP, GIF or AVIF.`);
	}
	if (file.size > MAX_BYTES) {
		error(413, 'That image is too large. Try one under 4 MB.');
	}

	const bytes = Buffer.from(await file.arrayBuffer());
	const id = crypto.randomUUID().replace(/-/g, '');
	const width = Number(form.get('width')) || null;
	const height = Number(form.get('height')) || null;

	try {
		await db.insert(image).values({
			id,
			filename: file.name.slice(0, 200),
			mimeType: file.type,
			byteSize: bytes.byteLength,
			width,
			height,
			data: bytes.toString('base64')
		});
	} catch (err) {
		console.error('[admin] image upload failed:', err);
		error(500, 'Could not save that image.');
	}

	return json({ id, url: `/img/${id}`, filename: file.name });
};
