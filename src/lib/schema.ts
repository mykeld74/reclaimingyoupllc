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
