/**
 * Single source of truth for practice details.
 * Change it here and it changes everywhere, including structured data.
 */

export const site = {
	name: 'Reclaiming You, PLLC',
	tagline: 'Finding freedom through healing',
	url: 'https://www.reclaimingyoupllc.com',
	description:
		'EMDR and trauma-informed therapy for adults with high-functioning anxiety. In person in Wheat Ridge, CO and online throughout Colorado.',

	therapist: {
		name: 'Janel Beidel',
		credentials: 'LCSW',
		fullTitle: 'Janel Beidel, LCSW',
		certification: 'EMDRIA Certified EMDR Therapist',
		license: 'Colorado LCSW license CSW.09930092'
	},

	contact: {
		email: 'Janel@reclaimingyoupllc.com',
		emailSubject: 'Website Inquiry',
		phone: '(720) 915-8474',
		phoneHref: 'tel:+17209158474'
	},

	address: {
		street: '4251 Kipling St., Suite 560',
		city: 'Wheat Ridge',
		state: 'CO',
		zip: '80033',
		mapUrl: 'https://maps.app.goo.gl/GJmemEJnZPRzA7Px6',
		// Approximate coordinates for 4251 Kipling St, Wheat Ridge CO.
		lat: 39.7756,
		lng: -105.1105
	},

	/** Outbound scheduling. Headway handles insurance-billed clients. */
	booking: {
		consultUrl: 'https://calendar.app.google/KbQJbNT6ExzvfLsA7',
		consultLabel: 'Book a free 15-minute consult',
		headwayUrl: 'https://care.headway.co/providers/janel-beidel-2',
		headwayLabel: 'Schedule a session'
	},

	/** Areas served in person; telehealth covers the whole state. */
	serviceArea: ['Wheat Ridge', 'Arvada', 'Golden', 'Lakewood', 'West Denver'],
	telehealthArea: 'Colorado',

	hours: 'Mornings, afternoons, some evenings, and Saturday mornings.',

	/**
	 * Structured opening hours, for local search results.
	 *
	 * Taken from the business hours in Janel's own email signature —
	 * "Wednesdays and Thursdays 9-6, Fridays 9-4, and Saturdays 9-1" — which
	 * is the only precise statement of them anywhere. It squares with the
	 * prose above, but this is the version Google will show people, so it
	 * needs confirming before launch. Set to `[]` to publish no hours at all,
	 * which is better than publishing wrong ones.
	 */
	openingHours: [
		{ days: ['Wednesday', 'Thursday'], opens: '09:00', closes: '18:00' },
		{ days: ['Friday'], opens: '09:00', closes: '16:00' },
		{ days: ['Saturday'], opens: '09:00', closes: '13:00' }
	],

	/**
	 * Other places this practice is listed, for entity disambiguation. Only
	 * profiles of Janel or the practice belong here — not articles about her,
	 * and nothing unverified.
	 */
	profiles: ['https://care.headway.co/providers/janel-beidel-2'],

	/**
	 * Insurance. The old site disagreed with itself: the homepage FAQ listed six
	 * payers and the About page listed four. Using the fuller homepage list —
	 * flag for Janel to confirm before launch.
	 */
	insurance: ['Aetna', 'Cigna', 'Kaiser', 'Providence', 'Select Health', 'UnitedHealthcare'],
	insuranceNote: 'Superbills provided for out-of-network reimbursement.',

	crisis: {
		text: 'If this is an emergency, call 911. For crisis support, call 988, call 844-493-8255, or text TALK to 38255.',
		url: 'https://coloradocrisisservices.org'
	}
} as const;

export const mailto = `mailto:${site.contact.email}?subject=${encodeURIComponent(site.contact.emailSubject)}`;

export const fullAddress = `${site.address.street}, ${site.address.city}, ${site.address.state} ${site.address.zip}`;

export type NavItem = {
	label: string;
	href: string;
	children?: { label: string; href: string; blurb: string }[];
};

export const nav: NavItem[] = [
	{
		label: 'Services',
		href: '/services',
		children: [
			{
				label: 'Anxiety Therapy',
				href: '/anxiety-therapy-wheat-ridge-co',
				blurb: 'For the overthinking, the perfectionism, and the mind that never shuts off.'
			},
			{
				label: 'Trauma & EMDR Therapy',
				href: '/trauma-therapy-wheat-ridge-co',
				blurb: 'For survival patterns built over years — people-pleasing, hypervigilance, guilt.'
			},
			{
				label: 'PTSD Therapy',
				href: '/ptsd-therapy-wheat-ridge-co',
				blurb: 'For a specific event that split your life into before and after.'
			}
		]
	},
	{ label: 'About', href: '/about' },
	{ label: 'Blog', href: '/blog' },
	{ label: 'Publications', href: '/publications' },
	{ label: 'Contact', href: '/contact' }
];
