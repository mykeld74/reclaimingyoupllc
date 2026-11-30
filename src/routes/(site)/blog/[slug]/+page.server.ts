import { error } from '@sveltejs/kit';
import { getPublished, listRelated } from '#lib/server/posts.ts';
import { renderBody, readingTime } from '#lib/post-body.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, setHeaders }) => {
	const post = await getPublished(params.slug);
	if (!post) error(404, 'That post doesn’t exist — it may have been renamed or unpublished.');

	setHeaders({ 'cache-control': 'public, max-age=0, s-maxage=600' });

	return {
		post,
		html: renderBody(post.body),
		minutes: readingTime(post.body),
		related: await listRelated(post.slug, 2)
	};
};
