import { ORIGIN, BETTER_AUTH_SECRET } from '$app/env/private';
import { betterAuth } from 'better-auth/minimal';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { sveltekitCookies } from 'better-auth/svelte-kit';
import { getRequestEvent } from '$app/server';
import { db } from '#lib/server/db/index.ts';

export const auth = betterAuth({
	baseURL: ORIGIN,
	secret: BETTER_AUTH_SECRET,
	database: drizzleAdapter(db, { provider: 'pg' }),
	emailAndPassword: {
		enabled: true,
		/**
		 * This is a single-author site. Accounts are created with
		 * `pnpm admin:create`, never through a public form — otherwise /admin
		 * would be an open door with a login box on it.
		 */
		disableSignUp: true,
		/**
		 * Keep in step with MIN_PASSWORD_LENGTH in scripts/create-admin.js.
		 * That script writes the password hash straight to the database rather
		 * than going through Better Auth's API, so it enforces its own minimum
		 * — if the two drift, it will happily create an account that this
		 * config then refuses.
		 */
		minPasswordLength: 8
	},
	session: {
		expiresIn: 60 * 60 * 24 * 30, // 30 days
		updateAge: 60 * 60 * 24 // refresh the cookie at most once a day
	},
	advanced: {
		cookiePrefix: 'ry'
	},
	plugins: [
		sveltekitCookies(getRequestEvent) // make sure this is the last plugin in the array
	]
});
