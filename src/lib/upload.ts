/**
 * Downscale in the browser before upload.
 *
 * Phone photos are routinely 4000px wide and several megabytes. The blog never
 * displays anything wider than ~1600px, and the images live in Postgres, so
 * shrinking here keeps both the database and the page weight sensible.
 */
const MAX_EDGE = 1600;
const QUALITY = 0.82;

export type Uploaded = { id: string; url: string; filename: string };

async function downscale(file: File): Promise<File> {
	// GIFs may be animated; a canvas would flatten them to one frame.
	if (file.type === 'image/gif') return file;

	let bitmap: ImageBitmap;
	try {
		bitmap = await createImageBitmap(file);
	} catch {
		return file; // Unsupported by this browser — let the server decide.
	}

	const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height));
	if (scale === 1 && file.size < 900_000) {
		bitmap.close();
		return file;
	}

	const canvas = document.createElement('canvas');
	canvas.width = Math.round(bitmap.width * scale);
	canvas.height = Math.round(bitmap.height * scale);

	const ctx = canvas.getContext('2d');
	if (!ctx) {
		bitmap.close();
		return file;
	}
	ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
	bitmap.close();

	const blob = await new Promise<Blob | null>((resolve) =>
		canvas.toBlob(resolve, 'image/webp', QUALITY)
	);
	if (!blob || blob.size >= file.size) return file;

	const name = file.name.replace(/\.[^.]+$/, '') + '.webp';
	return new File([blob], name, { type: 'image/webp' });
}

export async function uploadImage(file: File): Promise<Uploaded> {
	const prepared = await downscale(file);

	const body = new FormData();
	body.append('file', prepared);

	const dims = await imageSize(prepared).catch(() => null);
	if (dims) {
		body.append('width', String(dims.width));
		body.append('height', String(dims.height));
	}

	const response = await fetch('/admin/upload', { method: 'POST', body });
	if (!response.ok) {
		const text = await response.text().catch(() => '');
		throw new Error(text.slice(0, 200) || `Upload failed (${response.status})`);
	}
	return (await response.json()) as Uploaded;
}

async function imageSize(file: File): Promise<{ width: number; height: number }> {
	const bitmap = await createImageBitmap(file);
	const size = { width: bitmap.width, height: bitmap.height };
	bitmap.close();
	return size;
}
