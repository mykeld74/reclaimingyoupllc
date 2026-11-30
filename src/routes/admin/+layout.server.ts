import { redirect } from '@sveltejs/kit';
import type { LayoutServerLoad } from './$types';

/**
 * One guard for the whole admin area. Every page under /admin inherits it, so
 * a new route can't accidentally ship unprotected.
 */
export const load: LayoutServerLoad = ({ locals, url }) => {
	const onLoginPage = url.pathname === '/admin/login';

	if (!locals.user && !onLoginPage) {
		redirect(303, `/admin/login?redirectTo=${encodeURIComponent(url.pathname + url.search)}`);
	}

	if (locals.user && onLoginPage) {
		redirect(303, '/admin');
	}

	return { user: locals.user ?? null };
};
