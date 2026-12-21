// Builds /sitemap.xml from the list of languages, dated with the build day.
import type { APIRoute } from 'astro';
import { site } from '../data/site';
import { homePath, languages, type Lang } from '../i18n';

export const GET: APIRoute = () => {
    const langs = Object.keys(languages) as Lang[];
    const today = new Date().toISOString().slice(0, 10);
    const abs = (path: string) => new URL(path, site.url).href;

    const alternates = [
        ...langs.map((l) => `        <xhtml:link rel="alternate" hreflang="${l}" href="${abs(homePath[l])}"/>`),
        `        <xhtml:link rel="alternate" hreflang="x-default" href="${abs(homePath.en)}"/>`,
    ].join('\n');

    const urls = langs
        .map(
            (l) => `    <url>
        <loc>${abs(homePath[l])}</loc>
        <lastmod>${today}</lastmod>
${alternates}
    </url>`,
        )
        .join('\n');

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;
    return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
