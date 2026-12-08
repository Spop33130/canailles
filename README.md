# Les Canailles — site du bistrot

Le site des Canailles, bistrot à la française tenu par Khadija et son fils
Sabri, 246 boulevard Jean-Jacques Bosc à Bègles. Deux pages ouvertes à
Google : l’accueil (grande photo, le lieu, trois moments de la journée,
avis, réservation, Instagram, infos pratiques, « Bon à savoir ») et la
carte complète avec la cave. S’y ajoutent les mentions légales et une
page 404.

## Faire tourner le projet

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # vérification des types (astro check) puis build dans dist/
```

## Choix techniques

- **Astro, sortie 100 % statique.** Le JavaScript envoyé se limite au menu
  mobile, au fond de l’en-tête au défilement, à l’apparition des blocs, à
  la pastille « Ouvert / Fermé » calculée à l’heure de Paris, aux pastilles
  de la page carte et au chargement du module Zenchef. Sans JavaScript, la
  page reste complète et « Réserver » mène à la page Zenchef.
- **Structure et ergonomie calquées sur bistrotraoul.fr**, à la demande du
  patron : héros plein écran, « Le lieu », trois moments, bandeau
  « Réserver », infos pratiques, page carte séparée, barre d’actions
  mobile. Les textes, photos et le code sont propres aux Canailles.
- **Réservation en ligne par Zenchef, téléphone à côté.** Le script de
  Zenchef ne se charge qu’au survol ou au clic d’un bouton « Réserver »,
  sans ses traceurs Google : le site ne dépose aucun cookie, donc pas de
  bandeau de consentement. Détails dans `src/components/ModuleZenchef.astro`.
- **Barre d’actions mobile** : Réserver, Appeler, La carte, dans cet ordre
  (choix du patron).
- **La carte est du texte, pas une image.** Lisible sur téléphone, trouvable
  par Google, et un prix se change dans `src/data/carte.ts` sans retoucher de
  visuel.
- **Charte du patron** : rouge `#602020`, beige `#F5F5DC`, Poppins
  auto-hébergée via `@fontsource/poppins` (500, 700, 700 italique).
- **Le logo est un masque d’une seule couleur** (`src/assets/brand/`) : il
  prend la couleur du texte, rouge dans l’en-tête, beige sur la photo du
  haut et dans le pied de page.
- **Vercel** en hébergement statique ; en-têtes de sécurité (dont la CSP
  ouverte aux seuls domaines Zenchef) et cache dans `vercel.json`.
- **Domaine `lescanailles-begles.fr`** : zone DNS chez o2switch, qui pointe
  vers Vercel ; `www` redirige vers l’adresse sans www.

## Où sont les choses

| Chemin | Contenu |
|---|---|
| `src/data/carte.ts` | La carte : menu du midi, entrées, à partager, plats, desserts, origine de la viande |
| `src/data/vins.ts` | La cave : rouges, blancs, rosés, pétillants, au verre, en demi et en bouteille |
| `src/data/maison.ts` | Adresse, téléphone, Instagram, Zenchef, horaires, société exploitante |
| `src/data/donnees-structurees.ts` | Balisage schema.org : `Restaurant` sur l’accueil, `Menu` sur la carte, calculés depuis les fichiers ci-dessus |
| `src/pages/index.astro`, `src/pages/la-carte.astro` | Les deux pages indexées |
| `src/pages/robots.txt.ts`, `src/pages/sitemap.xml.ts` | Générés au build à partir de `site` dans `astro.config.mjs` |
| `src/assets/photos/` | Les photos, numérotées `NN-description.jpg` |
| `src/assets/brand/logo-canailles.png` | Logo détouré (masque alpha) |
| `public/` | Favicon, icône Apple, image de partage (`og-canailles.jpg`) |
| `src/lib/chemin-public.ts` | L'adresse d'une page vue par les visiteurs (`/la-carte`, pas `/la-carte.html`), pour les liens actifs et l'adresse canonique |
| `src/styles/tokens.css` | Couleurs, police, espacements : la seule source des réglages visuels |
| `src/components/` | Une section de page par fichier, plus l’en-tête, le pied de page, la barre d’actions et le module Zenchef |
