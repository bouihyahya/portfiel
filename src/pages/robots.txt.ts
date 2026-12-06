import type { APIRoute } from 'astro';
import config from '../../client.config.json';

export const GET: APIRoute = () =>
  new Response(`User-agent: *\nAllow: /\nSitemap: ${new URL('/sitemap.xml', config.site.url).href}\n`);
