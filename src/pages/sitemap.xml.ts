import type { APIRoute } from 'astro';
import config from '../../client.config.json';

const pages = ['/', '/chambres/', ...config.chambres.map((c) => `/chambres/${c.id}/`), '/galerie/', '/reservation/', '/contact/', '/mentions-legales/', '/confidentialite/'];

export const GET: APIRoute = () =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
      .map((p) => `  <url><loc>${new URL(p, config.site.url).href}</loc></url>`)
      .join('\n')}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
