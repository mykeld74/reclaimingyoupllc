import { listPublished } from '#lib/server/posts.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	return { posts: await listPublished() };
};
