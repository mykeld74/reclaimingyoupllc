import { site, fullAddress } from './site.ts';

/**
 * Structured data for the practice. Local search is how most people find a
 * therapist, so the address, service area and credentials are worth stating
 * in a form search engines can read directly.
 */
export const practiceSchema = {
	'@context': 'https://schema.org',
	'@type': ['MedicalBusiness', 'ProfessionalService'],
	'@id': `${site.url}/#practice`,
	name: site.name,
	description: site.description,
	url: site.url,
	telephone: site.contact.phone,
	email: site.contact.email,
	image: `${site.url}/icon-512.png`,
	priceRange: '$$',
	address: {
		'@type': 'PostalAddress',
		streetAddress: site.address.street,
		addressLocality: site.address.city,
		addressRegion: site.address.state,
		postalCode: site.address.zip,
		addressCountry: 'US'
	},
	geo: {
		'@type': 'GeoCoordinates',
		latitude: site.address.lat,
		longitude: site.address.lng
	},
	areaServed: [
		...site.serviceArea.map((name) => ({ '@type': 'City', name })),
		{ '@type': 'State', name: 'Colorado' }
	],
	medicalSpecialty: 'Psychiatric',
	/*
	 * Hours and payment details are what local results actually surface —
	 * "open now", "accepts Aetna" — so they're worth stating explicitly
	 * rather than leaving search engines to parse them out of prose.
	 */
	openingHoursSpecification: site.openingHours.map((slot) => ({
		'@type': 'OpeningHoursSpecification',
		dayOfWeek: slot.days.map((d) => `https://schema.org/${d}`),
		opens: slot.opens,
		closes: slot.closes
	})),
	currenciesAccepted: 'USD',
	paymentAccepted: 'Insurance, Credit Card',
	healthPlanNetworkId: [...site.insurance],
	sameAs: [...site.profiles],
	availableService: [
		{ '@type': 'MedicalTherapy', name: 'EMDR Therapy' },
		{ '@type': 'MedicalTherapy', name: 'Trauma Therapy' },
		{ '@type': 'MedicalTherapy', name: 'Anxiety Therapy' },
		{ '@type': 'MedicalTherapy', name: 'PTSD Therapy' }
	],
	founder: { '@id': `${site.url}/#janel` },
	provider: { '@id': `${site.url}/#janel` }
};

export const personSchema = {
	'@context': 'https://schema.org',
	'@type': 'Person',
	'@id': `${site.url}/#janel`,
	name: site.therapist.name,
	honorificSuffix: site.therapist.credentials,
	jobTitle: 'Licensed Clinical Social Worker',
	description: site.therapist.certification,
	url: `${site.url}/about`,
	telephone: site.contact.phone,
	email: site.contact.email,
	worksFor: { '@id': `${site.url}/#practice` },
	workLocation: {
		'@type': 'Place',
		name: site.name,
		address: fullAddress
	},
	alumniOf: [
		{ '@type': 'CollegeOrUniversity', name: 'Lancaster Bible College' },
		{ '@type': 'CollegeOrUniversity', name: 'University of Denver' }
	],
	knowsAbout: [
		'EMDR',
		'High-functioning anxiety',
		'Complex trauma',
		'PTSD',
		'Internal Family Systems',
		'Somatic therapy',
		'Nervous system regulation'
	],
	sameAs: [...site.profiles],
	hasCredential: [
		{
			'@type': 'EducationalOccupationalCredential',
			credentialCategory: 'license',
			name: site.therapist.license
		},
		{
			'@type': 'EducationalOccupationalCredential',
			credentialCategory: 'certification',
			name: site.therapist.certification,
			recognizedBy: { '@type': 'Organization', name: 'EMDRIA' }
		}
	]
};

/**
 * One `Service` node per treatment page.
 *
 * The practice-level graph says what the business is; this says what each page
 * is *for*, tied back to the same provider and area — which is what lets a
 * service page rank for its own query rather than only the homepage ranking
 * for everything.
 */
export function serviceSchema(input: {
	name: string;
	description: string;
	url: string;
	therapyType: string;
}) {
	return {
		'@context': 'https://schema.org',
		'@type': 'MedicalWebPage',
		'@id': new URL(input.url, site.url).href,
		name: input.name,
		description: input.description,
		url: new URL(input.url, site.url).href,
		inLanguage: 'en-US',
		isPartOf: { '@id': `${site.url}/#website` },
		about: {
			'@type': 'MedicalTherapy',
			name: input.therapyType
		},
		provider: { '@id': `${site.url}/#practice` },
		audience: { '@type': 'Patient', suggestedMinAge: 18 },
		areaServed: [
			...site.serviceArea.map((name) => ({ '@type': 'City', name })),
			{ '@type': 'State', name: 'Colorado' }
		]
	};
}

export const websiteSchema = {
	'@context': 'https://schema.org',
	'@type': 'WebSite',
	'@id': `${site.url}/#website`,
	url: site.url,
	name: site.name,
	description: site.description,
	inLanguage: 'en-US',
	publisher: { '@id': `${site.url}/#practice` }
};

export function faqSchema(items: { q: string; a: string }[]) {
	return {
		'@context': 'https://schema.org',
		'@type': 'FAQPage',
		mainEntity: items.map(({ q, a }) => ({
			'@type': 'Question',
			name: q,
			acceptedAnswer: { '@type': 'Answer', text: a }
		}))
	};
}

export function breadcrumbSchema(trail: { name: string; href: string }[]) {
	return {
		'@context': 'https://schema.org',
		'@type': 'BreadcrumbList',
		itemListElement: trail.map((item, i) => ({
			'@type': 'ListItem',
			position: i + 1,
			name: item.name,
			item: new URL(item.href, site.url).href
		}))
	};
}
