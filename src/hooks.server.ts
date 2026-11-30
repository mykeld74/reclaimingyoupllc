import type { Handle } from '@sveltejs/kit/hooks';
import { sequence } from '@sveltejs/kit/hooks';
import { redirect } from '@sveltejs/kit';
import { building } from '$app/env';
import { auth } from '#lib/server/auth.ts';
import { svelteKitHandler } from 'better-auth/svelte-kit';

/**
 * Permanent redirects for URLs the Squarespace site published. These are
 * indexed and may be linked from directories, so they move rather than 404.
 */
const LEGACY: Record<string, string> = {
	'/home': '/',
	'/services-1': '/anxiety-therapy-wheat-ridge-co',
	'/cart': '/',
	// Friendlier aliases, pointing at the canonical keyword slugs.
	'/anxiety-therapy': '/anxiety-therapy-wheat-ridge-co',
	'/trauma-therapy': '/trauma-therapy-wheat-ridge-co',
	'/ptsd-therapy': '/ptsd-therapy-wheat-ridge-co',
	'/emdr': '/trauma-therapy-wheat-ridge-co',
	'/privacy': '/privacy-policies',
	'/privacy-policy': '/privacy-policies',
	'/terms': '/terms-of-use'
};

const handleLegacyRedirects: Handle = async ({ event, resolve }) => {
	const path = event.url.pathname.replace(/\/+$/, '') || '/';
	const target = LEGACY[path.toLowerCase()];
	if (target && target !== event.url.pathname) redirect(308, target);
	return resolve(event);
};

const handleBetterAuth: Handle = async ({ event, resolve }) => {
	const session = await auth.api.getSession({ headers: event.request.headers });

	if (session) {
		event.locals.session = session.session;
		event.locals.user = session.user;
	}

	return svelteKitHandler({ event, resolve, auth, building });
};

/**
 * Nothing under /admin is indexable, and the admin UI is not something to
 * frame or sniff. Applied here so no individual route can forget it.
 */
const handleSecurityHeaders: Handle = async ({ event, resolve }) => {
	const response = await resolve(event);

	response.headers.set('X-Content-Type-Options', 'nosniff');
	response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');

	if (event.url.pathname.startsWith('/admin')) {
		response.headers.set('X-Robots-Tag', 'noindex, nofollow');
		response.headers.set('X-Frame-Options', 'DENY');
		response.headers.set('Cache-Control', 'no-store');
	}

	return response;
};

export const handle: Handle = sequence(
	handleLegacyRedirects,
	handleBetterAuth,
	handleSecurityHeaders
);
