// Site 100 % statique : quelques petits scripts (menu mobile, pastille
// « ouvert maintenant », pastilles de la carte, chargement de Zenchef).
// build.format 'file' + cleanUrls côté Vercel : /la-carte.html servi en /la-carte.
// `site` sert aux URL absolues (canonical, Open Graph, sitemap, JSON-LD).
// Le domaine est acheté chez o2switch, qui garde la zone DNS : @ et www
// pointent sur Vercel, www redirige vers l'adresse sans www (vercel.json).
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://lescanailles-begles.fr',
  trailingSlash: 'never',
  build: { format: 'file' },
});
