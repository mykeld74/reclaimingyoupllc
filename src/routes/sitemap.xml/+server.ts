import { listPublished } from '#lib/server/posts.ts';
import { services } from '#lib/content/services.ts';
import { site } from '#lib/site.ts';
import type { RequestHandler } from './$types';

const escape = (s: string) =>
	s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: RequestHandler = async ({ setHeaders }) => {
	const posts = await listPublished();

	const pages: { path: string; priority: string; changefreq: string; lastmod?: string }[] = [
		{ path: '/', priority: '1.0', changefreq: 'weekly' },
		{ path: '/about', priority: '0.9', changefreq: 'monthly' },
		{ path: '/services', priority: '0.9', changefreq: 'monthly' },
		...services.map((s) => ({
			path: `/${s.slug}`,
			priority: '0.8',
			changefreq: 'monthly'
		})),
		{ path: '/blog', priority: '0.8', changefreq: 'weekly' },
		{ path: '/contact', priority: '0.8', changefreq: 'monthly' },
		{ path: '/publications', priority: '0.6', changefreq: 'monthly' },
		...posts.map((p) => ({
			path: `/blog/${p.slug}`,
			priority: '0.7',
			changefreq: 'yearly',
			lastmod: new Date(p.updatedAt).toISOString()
		}))
	];

	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
	.map(
		(p) => `	<url>
		<loc>${escape(new URL(p.path, site.url).href)}</loc>${p.lastmod ? `\n\t\t<lastmod>${p.lastmod}</lastmod>` : ''}
		<changefreq>${p.changefreq}</changefreq>
		<priority>${p.priority}</priority>
	</url>`
	)
	.join('\n')}
</urlset>`;

	setHeaders({
		'content-type': 'application/xml; charset=utf-8',
		'cache-control': 'public, max-age=0, s-maxage=3600'
	});

	return new Response(body);
};
