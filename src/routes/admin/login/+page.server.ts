import { fail, redirect } from '@sveltejs/kit';
import { auth } from '#lib/server/auth.ts';
import { APIError } from 'better-auth/api';
import type { Actions } from './$types';

/** FormData entries are `string | File`; only strings are meaningful here. */
function text(value: FormDataEntryValue | null): string {
	return typeof value === 'string' ? value : '';
}

/** Keep the redirect target on this site — never bounce to an external URL. */
function safeRedirect(value: FormDataEntryValue | null): string {
	const target = typeof value === 'string' ? value : '';
	return target.startsWith('/') && !target.startsWith('//') ? target : '/admin';
}

export const actions: Actions = {
	default: async ({ request }) => {
		const form = await request.formData();
		const email = text(form.get('email')).trim();
		const password = text(form.get('password'));
		const redirectTo = safeRedirect(form.get('redirectTo'));

		if (!email || !password) {
			return fail(400, { email, message: 'Enter your email and password.' });
		}

		try {
			await auth.api.signInEmail({
				body: { email, password },
				headers: request.headers
			});
		} catch (error) {
			// Deliberately vague: don't reveal whether the address has an account.
			if (error instanceof APIError) {
				return fail(400, { email, message: 'That email and password don’t match.' });
			}
			console.error('[admin] sign-in failed:', error);
			return fail(500, {
				email,
				message: 'Something went wrong signing in. Check the database connection and try again.'
			});
		}

		redirect(303, redirectTo);
	}
};
