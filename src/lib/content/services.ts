/**
 * Copy for the three service pages.
 *
 * Carried over from the Squarespace site and tightened; the substance, the
 * clinical claims and Janel's voice are hers. Keeping it here rather than in
 * markup means she can review all three pages side by side in one file.
 *
 * The URLs keep their original keyword-rich slugs, because those are the ones
 * search engines have already indexed.
 */

export type Detail = { term: string; description: string };

export type ServicePage = {
	slug: string;
	navLabel: string;
	h1: string;
	/** Browser/search title. */
	metaTitle: string;
	metaDescription: string;
	/** The therapy this page is about, for structured data. */
	therapyType: string;
	/** The one line that should make the right person feel recognised. */
	tagline: string;
	intro: string[];
	/** Optional plain list between the intro paragraphs. */
	introList?: string[];
	introOutro?: string;
	signs: { heading: string; intro?: string; items: Detail[] | string[] };
	approach: { heading: string; intro?: string; items: Detail[] };
	process: { heading: string; intro?: string; items: Detail[] };
	closing: { heading: string; body: string[] };
};

const location =
	'In person at the Wheat Ridge, CO office — easy to reach from Arvada, Golden, Lakewood, and west Denver — or by telehealth anywhere in Colorado.';
const scheduling = 'Flexible scheduling, including evening and Saturday hours.';

export const services: ServicePage[] = [
	{
		slug: 'anxiety-therapy-wheat-ridge-co',
		navLabel: 'Anxiety Therapy',
		h1: 'Therapy for Anxiety in Wheat Ridge, CO',
		metaTitle: 'Anxiety Therapy in Wheat Ridge, CO | High-Functioning',
		therapyType: 'Anxiety Therapy',
		metaDescription:
			'Therapy for high-functioning anxiety, overthinking and perfectionism in Wheat Ridge, CO and online across Colorado. Free 15-minute consult.',
		tagline: "You're achieving everything on paper, but inside, your mind never shuts off.",
		intro: ['Have you been:'],
		introList: [
			'Overthinking EVERY decision?',
			'Experiencing the fear of failing or disappointing others?',
			'Unable to relax and can’t set boundaries?',
			'Feeling like an “impostor” despite your success?',
			'Believing “If I don’t do it all, everything falls apart” or “I am only worthy if I am productive”?'
		],
		introOutro: 'If that’s you, we need to connect. I can help.',
		signs: {
			heading: 'What anxiety costs you',
			intro:
				'High-functioning anxiety is easy to miss from the outside, because it looks like competence. From the inside it feels like this:',
			items: [
				{
					term: 'A mind that won’t stop',
					description:
						'Replaying conversations, pre-writing emails at 2am, rehearsing every possible version of tomorrow.'
				},
				{
					term: 'Performance as protection',
					description:
						'Over-preparing and over-delivering, because being impressive feels safer than being known.'
				},
				{
					term: 'Boundaries that never hold',
					description:
						'Saying yes before you’ve thought about it, then resenting the thing you agreed to.'
				},
				{
					term: 'Rest that feels like risk',
					description:
						'Sitting still brings guilt rather than relief, so you stay busy to stay comfortable.'
				},
				{
					term: 'Success that doesn’t land',
					description:
						'You hit the goal, feel nothing much, and immediately move the finish line further out.'
				}
			]
		},
		approach: {
			heading: 'What a session will look like',
			intro:
				'Together we’ll quiet the inner critic, break the burnout cycle, and teach you to rest without guilt.',
			items: [
				{
					term: 'Release what your body is holding',
					description:
						'Anxiety isn’t only a thought problem. We’ll build somatic skills that discharge the stress your body has been carrying, so calm becomes something you can actually feel.'
				},
				{
					term: 'Find the beliefs underneath',
					description:
						'We’ll identify the core beliefs feeding the anxiety — “I’m only worthy if I’m productive,” “if I don’t do it all, everything falls apart” — and name them plainly.'
				},
				{
					term: 'Work on those beliefs directly',
					description:
						'Using EMDR and other evidence-based approaches, we go after the experiences that installed those beliefs, instead of managing the symptoms forever.'
				}
			]
		},
		process: {
			heading: 'Start living with ease instead of pressure',
			intro: 'What changes, over time, is not how much you care. It’s how much it costs you.',
			items: [
				{
					term: 'You decide faster',
					description:
						'Choices stop requiring a committee meeting in your head, because you trust yourself to handle being wrong.'
				},
				{
					term: 'You say no and survive it',
					description:
						'Boundaries stop feeling like a betrayal of other people and start feeling like honesty.'
				},
				{
					term: 'You rest without earning it',
					description:
						'Downtime becomes something you’re allowed to have, not something you have to justify.'
				}
			]
		},
		closing: {
			heading: 'Begin anxiety therapy in Wheat Ridge, CO',
			body: [location, scheduling]
		}
	},

	{
		slug: 'trauma-therapy-wheat-ridge-co',
		navLabel: 'Trauma & EMDR Therapy',
		h1: 'Trauma & EMDR Therapy in Wheat Ridge, CO',
		metaTitle: 'Trauma & EMDR Therapy in Wheat Ridge, CO',
		therapyType: 'Eye Movement Desensitization and Reprocessing (EMDR)',
		metaDescription:
			'EMDR, somatic and IFS-informed trauma therapy for adults in Wheat Ridge, CO and online across Colorado. For complex trauma, chronic stress and relational wounds.',
		tagline:
			'You’re managing everything on the outside. But inside, your nervous system never gets rest.',
		intro: [
			'From the outside, it looks like you have it all together. You’re dependable, hardworking, and always the one people rely on. Underneath, it feels like running on hyper-drive — waiting for the other shoe to drop, overthinking every interaction, carrying a weight you can’t quite name.',
			'Many people think trauma only comes from a single catastrophic event. But trauma also lives in the quiet, ongoing experiences:'
		],
		introList: [
			'Growing up feeling like you had to be “the good kid,” or handling adult responsibilities too early.',
			'Chronic emotional neglect, relationship instability, or loss.',
			'Lingering self-doubt that makes you work twice as hard just to feel “enough.”'
		],
		introOutro:
			'When your brain and body adapt to survive difficult environments, those survival strategies often look like perfectionism, people-pleasing, and high-functioning anxiety. You don’t have to stay in survival mode forever.',
		signs: {
			heading: 'How trauma shows up in daily life',
			intro:
				'Trauma isn’t just a memory. It’s a physical and emotional response stored in your nervous system. You might notice:',
			items: [
				{
					term: 'Constant hypervigilance',
					description: 'Feeling tense, unable to fully relax, always anticipating the worst.'
				},
				{
					term: 'Emotional exhaustion',
					description: 'Burning out from trying to keep everyone around you happy and calm.'
				},
				{
					term: 'Physical tension',
					description: 'Unexplained stomach issues, tightness in your chest, chronic jaw clenching.'
				},
				{
					term: 'Deep-seated guilt',
					description: 'Feeling selfish whenever you set a boundary or say no.'
				},
				{
					term: 'Disconnection',
					description: 'Feeling detached from your life, your loved ones, or your own body.'
				}
			]
		},
		approach: {
			heading: 'A holistically grounded approach to healing',
			intro:
				'Talk therapy alone doesn’t always reach the root, because trauma is stored in the body and the subconscious. I combine evidence-based practices so you can process the past without being overwhelmed by it.',
			items: [
				{
					term: 'EMDR',
					description:
						'Eye Movement Desensitization and Reprocessing helps your brain re-file distressing memories, so they stop triggering an active fight, flight, or freeze response in your body today.'
				},
				{
					term: 'Somatic experiencing & nervous system regulation',
					description:
						'We tune into how stress and trauma physically live in your body, teaching your nervous system how to safely return to a calm, anchored baseline.'
				},
				{
					term: 'Parts work (IFS-informed)',
					description:
						'We look gently at the different parts of you — the inner critic, the perfectionist, the pleaser — to understand why they protected you, while helping your true self take the driver’s seat.'
				}
			]
		},
		process: {
			heading: 'What therapy looks like together',
			intro:
				'Healing doesn’t mean reliving your painful past over and over. It means giving your nervous system the tools and safety it needs to finally lay that burden down.',
			items: [
				{
					term: 'Creating safety first',
					description:
						'Before we ever process old memories, we build concrete tools so you feel grounded and in control of every session.'
				},
				{
					term: 'Targeting the root',
					description:
						'We identify the underlying beliefs driving the anxiety or hypervigilance — “I’m unsafe,” “I’m responsible for everyone,” “I am not enough.”'
				},
				{
					term: 'Reclaiming your life',
					description:
						'As your brain processes these experiences, you’ll start setting healthier boundaries, feeling present in your body, and making choices out of desire rather than obligation.'
				}
			]
		},
		closing: {
			heading: 'Begin trauma therapy in Wheat Ridge, CO',
			body: [
				'You don’t have to carry this alone anymore. Whether you’re navigating past relational wounds, complex trauma, or chronic stress, healing is completely possible.',
				location,
				scheduling
			]
		}
	},

	{
		slug: 'ptsd-therapy-wheat-ridge-co',
		navLabel: 'PTSD Therapy',
		h1: 'Trauma & PTSD Therapy in Wheat Ridge, CO',
		metaTitle: 'PTSD Therapy in Wheat Ridge, CO | EMDR for Trauma',
		therapyType: 'Post-Traumatic Stress Disorder (PTSD) Treatment',
		metaDescription:
			'EMDR-based PTSD therapy for adults after a traumatic event, in Wheat Ridge, CO and online across Colorado. Trauma recovery that moves at your pace.',
		tagline:
			'Something happened that changed everything. You don’t have to keep carrying it alone.',
		intro: [
			'When you go through an overwhelming, traumatic event, your brain’s primary job is to keep you alive. But long after the event has passed, your mind and body can stay stuck in that high-alert survival state.',
			'Whether it happened recently or years ago, living with the aftermath can make the world feel unpredictable, unsafe, and exhausting. You might feel like there’s a clear line through your life: who you were before it happened, and who you are now.',
			'Trauma isn’t just a bad memory — it’s an active disruption in how your brain processes and stores experience. With the right support, your nervous system can heal, and you can feel safe in your own life again.'
		],
		signs: {
			heading: 'Signs you’re processing a traumatic event',
			intro:
				'Trauma affects everyone differently. It’s completely normal to experience a wide range of physical, emotional, and cognitive responses after a crisis or severe stressor, including:',
			items: [
				{
					term: 'Intrusive thoughts & flashbacks',
					description:
						'Unwanted memories, vivid images, or nightmares that make you feel like you’re re-living it all over again.'
				},
				{
					term: 'Avoidance',
					description:
						'Going out of your way to avoid specific places, people, driving routes, or conversations that remind you of what happened.'
				},
				{
					term: 'Hypervigilance & anxiety',
					description:
						'Feeling constantly on edge, easily startled, scanning rooms for danger, unable to let your guard down.'
				},
				{
					term: 'Emotional numbness',
					description:
						'Feeling detached from loved ones, struggling to access joy, or feeling hollow inside as a way to protect yourself from pain.'
				},
				{
					term: 'Physical distress',
					description:
						'Racing heart, tight chest, trouble sleeping, or sudden spikes of panic when triggered.'
				}
			]
		},
		approach: {
			heading: 'Targeted, evidence-based trauma recovery',
			intro:
				'You don’t have to spend years endlessly retelling the painful details of what happened to find relief. I use specialized, trauma-informed therapies to help your brain process what happened gently and effectively.',
			items: [
				{
					term: 'EMDR',
					description:
						'Considered one of the most effective treatments for PTSD. EMDR uses bilateral stimulation — eye movements or tapping — to help your brain unstick traumatic memories, so they become ordinary past events rather than active, present threats.'
				},
				{
					term: 'Somatic & nervous system regulation',
					description:
						'Trauma triggers live in the body. We’ll help you recognise your physical threat responses and give you real-time tools to discharge excess stress, calm your fight-or-flight system, and regain a sense of internal safety.'
				},
				{
					term: 'Cognitive & relational processing',
					description:
						'We address the painful beliefs that often follow a trauma — “it was my fault,” “I am unsafe,” “I can’t trust anyone” — and replace them with self-compassion, clarity, and control.'
				}
			]
		},
		process: {
			heading: 'What to expect in session',
			intro:
				'Your safety and comfort are always the top priority. Trauma therapy moves strictly at your pace.',
			items: [
				{
					term: 'Building your anchor',
					description:
						'We start by establishing ground rules for safety and teaching you practical somatic grounding tools. You will never be pushed to process a memory before you feel ready.'
				},
				{
					term: 'Targeting the event',
					description:
						'Using EMDR and somatic techniques, we systematically work through the distressing memory, reducing its emotional charge bit by bit.'
				},
				{
					term: 'Reclaiming your future',
					description:
						'As the memory loses its power over your daily life, we focus on rebuilding your confidence, deepening your relationships, and helping you step forward with renewed trust in yourself.'
				}
			]
		},
		closing: {
			heading: 'Start your recovery in Wheat Ridge, CO',
			body: ['You deserve to feel secure, present, and at peace again.', location, scheduling]
		}
	}
];

export function getService(slug: string): ServicePage | undefined {
	return services.find((s) => s.slug === slug);
}
