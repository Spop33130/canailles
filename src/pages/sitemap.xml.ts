// Plan du site pour les moteurs : l'accueil et la carte. Les mentions
// légales et la 404 sont en noindex, elles n'ont rien à y faire. Si une
// page s'ajoute un jour, on l'ajoute à `pages`.
//
// Écrit à la main plutôt qu'avec @astrojs/sitemap : une dépendance de
// plus pour dix lignes de XML ne se justifie pas.
import type { APIRoute } from 'astro';

const pages = ['/', '/la-carte'];

export const GET: APIRoute = ({ site }) => {
  const urls = pages.map((chemin) => `  <url><loc>${new URL(chemin, site).href}</loc></url>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
