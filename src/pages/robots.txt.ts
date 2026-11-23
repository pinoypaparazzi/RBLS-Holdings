import type { APIRoute } from 'astro';
import { SITE } from '../config/site';

export const GET: APIRoute = () => {
  const body = `User-agent: *
Allow: /
Disallow: /en/contact/received/
Disallow: /zh-cn/contact/received/
Disallow: /ar/contact/received/

Sitemap: ${new URL('/sitemap.xml', SITE.url).href}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
