#!/usr/bin/env node
/**
 * Creates (or updates the password of) an admin account.
 *
 * Public sign-up is disabled in src/lib/server/auth.ts, so this is the only
 * way an account comes into existence. Run it once per person who needs to
 * write posts:
 *
 *   pnpm admin:create
 *   pnpm admin:create janel@reclaimingyoupllc.com "Janel Beidel"
 *
 * It talks to Postgres directly rather than importing the SvelteKit auth
 * config, because that config reads `$app/env/private`, which only resolves
 * inside a running SvelteKit app. The password is hashed with better-auth's
 * own hasher, so the rows are exactly what the credential provider expects.
 */

import { createInterface } from 'node:readline/promises';
import { randomUUID } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { stdin, stdout } from 'node:process';
import pg from 'pg';
import { hashPassword } from 'better-auth/crypto';

/**
 * Keep in step with `minPasswordLength` in src/lib/server/auth.ts. This script
 * writes the hash directly rather than going through Better Auth's API, so it
 * has to enforce the minimum itself.
 */
const MIN_PASSWORD_LENGTH = 8;

/** Minimal .env reader — avoids a dependency just to start a script. */
function loadEnv() {
	if (process.env.DATABASE_URL) return;
	try {
		for (const line of readFileSync(new URL('../.env', import.meta.url), 'utf8').split('\n')) {
			const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
			if (!match) continue;
			const value = match[2].replace(/^["']|["']$/g, '');
			if (!process.env[match[1]]) process.env[match[1]] = value;
		}
	} catch {
		// No .env file — rely on the ambient environment.
	}
}

/**
 * Reads a line without echoing it to the terminal.
 *
 * Only a TTY can suppress the echo. When input is piped — a test, or CI — it
 * falls back to a plain read, so the script stays scriptable.
 */
function askHidden(prompt) {
	stdout.write(prompt);

	if (!stdin.isTTY) {
		return readLinePlain();
	}

	return new Promise((resolve) => {
		const wasRaw = stdin.isRaw;
		stdin.setRawMode(true);
		stdin.resume();

		let value = '';

		const finish = () => {
			stdin.off('data', onData);
			stdin.setRawMode(wasRaw);
			stdin.pause();
			stdout.write('\n');
			resolve(value);
		};

		const onData = (chunk) => {
			for (const byte of chunk) {
				if (byte === 0x03) {
					// Ctrl-C
					stdin.setRawMode(wasRaw);
					stdout.write('\n');
					process.exit(130);
				}
				if (byte === 0x0d || byte === 0x0a) return finish();
				if (byte === 0x7f || byte === 0x08) {
					value = value.slice(0, -1);
					continue;
				}
				value += String.fromCharCode(byte);
			}
		};

		stdin.on('data', onData);
	});
}

/** One line from piped stdin, without consuming more than that line. */
let pending = '';
function readLinePlain() {
	return new Promise((resolve) => {
		const take = () => {
			const index = pending.indexOf('\n');
			if (index === -1) return null;
			const line = pending.slice(0, index);
			pending = pending.slice(index + 1);
			return line.replace(/\r$/, '');
		};

		const ready = take();
		if (ready !== null) return resolve(ready);

		const onData = (chunk) => {
			pending += chunk;
			const line = take();
			if (line === null) return;
			stdin.off('data', onData);
			stdin.off('end', onEnd);
			resolve(line);
		};

		const onEnd = () => {
			stdin.off('data', onData);
			const rest = pending;
			pending = '';
			resolve(rest.replace(/\r$/, ''));
		};

		stdin.setEncoding('utf8');
		stdin.on('data', onData);
		stdin.once('end', onEnd);
		stdin.resume();
	});
}

async function main() {
	loadEnv();

	if (!process.env.DATABASE_URL) {
		console.error('DATABASE_URL is not set. Add it to .env first.');
		process.exit(1);
	}

	// Only attach readline when something actually needs prompting — it would
	// otherwise claim stdin and race the password reader below.
	let rl = null;
	const ask = async (prompt) => {
		if (!stdin.isTTY) {
			stdout.write(prompt);
			return readLinePlain();
		}
		rl ??= createInterface({ input: stdin, output: stdout });
		return rl.question(prompt);
	};

	const email = (process.argv[2] ?? (await ask('Email: '))).trim().toLowerCase();
	const name = (process.argv[3] ?? (await ask('Name: '))).trim() || email;
	rl?.close();

	if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
		console.error('That doesn’t look like an email address.');
		process.exit(1);
	}

	const password = await askHidden(`Password (min ${MIN_PASSWORD_LENGTH} characters): `);
	if (password.length < MIN_PASSWORD_LENGTH) {
		console.error(`Password must be at least ${MIN_PASSWORD_LENGTH} characters.`);
		process.exit(1);
	}
	const again = await askHidden('Confirm password: ');
	if (password !== again) {
		console.error('Passwords don’t match.');
		process.exit(1);
	}

	const isLocal = /@(localhost|127\.0\.0\.1|\[::1\])[:/]/i.test(process.env.DATABASE_URL);
	const pool = new pg.Pool({
		connectionString: process.env.DATABASE_URL,
		ssl: isLocal ? false : { rejectUnauthorized: false }
	});

	const client = await pool.connect();
	try {
		await client.query('BEGIN');

		const hash = await hashPassword(password);
		const now = new Date();

		const existing = await client.query('SELECT id FROM "user" WHERE lower(email) = $1', [email]);

		let userId;
		if (existing.rowCount > 0) {
			userId = existing.rows[0].id;
			console.log(`\nUser already exists — resetting the password for ${email}.`);
		} else {
			userId = randomUUID();
			await client.query(
				`INSERT INTO "user" (id, name, email, email_verified, created_at, updated_at)
				 VALUES ($1, $2, $3, true, $4, $4)`,
				[userId, name, email, now]
			);
		}

		// better-auth looks up credentials by provider_id = 'credential'.
		const account = await client.query(
			`SELECT id FROM account WHERE user_id = $1 AND provider_id = 'credential'`,
			[userId]
		);

		if (account.rowCount > 0) {
			await client.query(`UPDATE account SET password = $1, updated_at = $2 WHERE id = $3`, [
				hash,
				now,
				account.rows[0].id
			]);
		} else {
			await client.query(
				`INSERT INTO account (id, account_id, provider_id, user_id, password, created_at, updated_at)
				 VALUES ($1, $2, 'credential', $3, $4, $5, $5)`,
				[randomUUID(), userId, userId, hash, now]
			);
		}

		// Any existing sessions were issued against the old password.
		await client.query('DELETE FROM session WHERE user_id = $1', [userId]);

		await client.query('COMMIT');
		console.log(`\n✓ ${email} can now sign in at /admin/login`);
	} catch (error) {
		await client.query('ROLLBACK');
		console.error('\nFailed:', error.message);
		process.exitCode = 1;
	} finally {
		client.release();
		await pool.end();
	}
}

main();
