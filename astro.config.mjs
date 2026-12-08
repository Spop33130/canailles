// Site 100 % statique : quelques petits scripts (menu mobile, pastille
// « ouvert maintenant », pastilles de la carte, chargement de Zenchef).
// build.format 'file' + cleanUrls côté Vercel : /la-carte.html servi en /la-carte.
// `site` sert aux URL absolues (canonical, Open Graph, sitemap JSON-LD) —
// à remplacer le jour où un vrai nom de domaine est branché sur Vercel.
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://lescanailles-begles.vercel.app',
  trailingSlash: 'never',
  build: { format: 'file' },
});
