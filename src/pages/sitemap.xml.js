import { LANGS } from '../i18n.js';
import { pathIn, ROUTES, SITE_URL } from '../seo.js';

export function GET() {
  const today = new Date().toISOString().slice(0, 10);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${ROUTES.map((r) => {
  const home = r === '/' || r === '/en';
  const alts = [...LANGS.map((l) => [l, pathIn(r, l)]), ['x-default', pathIn(r, 'es')]]
    .map(([l, p]) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE_URL}${p}"/>`)
    .join('\n');
  return `  <url>\n    <loc>${SITE_URL}${r}</loc>\n${alts}\n    <lastmod>${today}</lastmod>\n    <changefreq>${home ? 'weekly' : 'monthly'}</changefreq>\n    <priority>${home ? '1.0' : '0.8'}</priority>\n  </url>`;
}).join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
