import { listPublished } from '#lib/server/posts.ts';
import { renderBody } from '#lib/post-body.ts';
import { site } from '#lib/site.ts';
import type { RequestHandler } from './$types';

const cdata = (s: string) => `<![CDATA[${s.replace(/]]>/g, ']]]]><![CDATA[>')}]]>`;

export const GET: RequestHandler = async ({ setHeaders }) => {
	const posts = await listPublished(20);

	const items = posts
		.map((p) => {
			const url = `${site.url}/blog/${p.slug}`;
			const date = new Date(p.publishedAt ?? p.createdAt).toUTCString();
			return `		<item>
			<title>${cdata(p.title)}</title>
			<link>${url}</link>
			<guid isPermaLink="true">${url}</guid>
			<pubDate>${date}</pubDate>
			<description>${cdata(p.excerpt)}</description>
			<content:encoded>${cdata(renderBody(p.body))}</content:encoded>
		</item>`;
		})
		.join('\n');

	const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">
	<channel>
		<title>${cdata(`${site.name} — Blog`)}</title>
		<link>${site.url}/blog</link>
		<description>${cdata(site.description)}</description>
		<language>en-us</language>
		<atom:link href="${site.url}/rss.xml" rel="self" type="application/rss+xml" />
${items}
	</channel>
</rss>`;

	setHeaders({
		'content-type': 'application/rss+xml; charset=utf-8',
		'cache-control': 'public, max-age=0, s-maxage=3600'
	});

	return new Response(body);
};
