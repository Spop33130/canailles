// L'adresse d'une page telle que les visiteurs la voient.
//
// Le site est construit en fichiers (build.format 'file') : au build, Astro
// voit /la-carte.html ou /index.html. Vercel, avec cleanUrls, les sert en
// /la-carte et /. Toute comparaison de chemin (lien actif, adresse
// canonique) doit passer par ici, sinon elle ne tombe jamais juste.
export function cheminPublic(url: URL): string {
  return url.pathname.replace(/(index)?\.html$/, '').replace(/(.)\/$/, '$1');
}
