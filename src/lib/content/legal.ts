/**
 * Legal documents exist in two places — their own routes (for direct links,
 * crawlers, and anyone who wants to print one) and a modal in the footer.
 * The copy lives in a single component each so the two can never drift.
 */
export const legalDocs = {
	terms: {
		title: 'Terms of Use',
		href: '/terms-of-use',
		updated: 'August 13, 2026'
	},
	privacy: {
		title: 'Privacy Policy',
		href: '/privacy-policies',
		updated: 'August 28, 2026'
	}
} as const;

export type LegalDoc = keyof typeof legalDocs;
