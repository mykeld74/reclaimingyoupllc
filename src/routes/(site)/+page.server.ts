import { listPublished } from '#lib/server/posts.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	// Janel liked how verticallysourced.com puts recent writing at the bottom
	// of the homepage. Empty is fine — the section hides itself.
	return { posts: await listPublished(3) };
};
