import { DATABASE_URL } from '$app/env/private';
import { drizzle as drizzleNeon } from 'drizzle-orm/neon-http';
import { drizzle as drizzlePg, type NodePgDatabase } from 'drizzle-orm/node-postgres';
import { neon } from '@neondatabase/serverless';
import pg from 'pg';
import * as schema from './schema.ts';

if (!DATABASE_URL) throw new Error('DATABASE_URL is not set');

/**
 * Two drivers, picked from the connection string.
 *
 * Production runs on Neon, whose serverless driver speaks HTTP so it works
 * inside Netlify functions, where a long-lived TCP pool isn't an option. Any
 * other `postgres://` URL gets node-postgres instead, so the site can run
 * against a local database with no cloud account.
 *
 * Drizzle's query API is identical across both, so the rest of the app is
 * written against one type and never has to know which is in use.
 */
const isNeon = /neon\.(tech|build)/i.test(DATABASE_URL);
const isLocal = /@(localhost|127\.0\.0\.1|\[::1\])[:/]/i.test(DATABASE_URL);

function connect(): NodePgDatabase<typeof schema> {
	if (isNeon) {
		return drizzleNeon(neon(DATABASE_URL), { schema }) as unknown as NodePgDatabase<typeof schema>;
	}

	const pool = new pg.Pool({
		connectionString: DATABASE_URL,
		max: 5,
		ssl: isLocal ? false : { rejectUnauthorized: false }
	});

	return drizzlePg(pool, { schema });
}

export const db = connect();
