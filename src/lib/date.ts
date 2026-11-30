const long = new Intl.DateTimeFormat('en-US', {
	year: 'numeric',
	month: 'long',
	day: 'numeric',
	timeZone: 'America/Denver'
});

const short = new Intl.DateTimeFormat('en-US', {
	year: 'numeric',
	month: 'short',
	day: 'numeric',
	timeZone: 'America/Denver'
});

export function formatDate(value: Date | string | number): string {
	return long.format(new Date(value));
}

export function formatDateShort(value: Date | string | number): string {
	return short.format(new Date(value));
}

/** `YYYY-MM-DDTHH:mm` in Denver time, for `<input type="datetime-local">`. */
export function toLocalInput(value: Date | string | null | undefined): string {
	if (!value) return '';
	const parts = new Intl.DateTimeFormat('en-CA', {
		year: 'numeric',
		month: '2-digit',
		day: '2-digit',
		hour: '2-digit',
		minute: '2-digit',
		hour12: false,
		timeZone: 'America/Denver'
	}).formatToParts(new Date(value));
	const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '00';
	return `${get('year')}-${get('month')}-${get('day')}T${get('hour')}:${get('minute')}`;
}
