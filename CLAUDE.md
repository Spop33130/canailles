# Les Canailles, site du bistrot

Contexte, stack et arborescence : [`README.md`](README.md).

## Les pièges

**Les horaires viennent de la fiche Google, pas de la bio Instagram.** Les
deux se contredisent (Instagram annonce le samedi jusqu’à 1 h et du lundi au mercredi
jusqu’à 19 h). Le client a tranché pour Google en septembre 2026. Si les
horaires changent, c’est `src/data/maison.ts` et rien d’autre : le tableau,
la pastille « Ouvert » et le JSON-LD en dépendent. Une fermeture après
minuit s’écrit au-delà de 24:00 (`'25:00'` pour 1 h).

**La carte et la cave sont recopiées de la carte papier** remise le
8 décembre 2026 (`src/data/carte.ts`, `src/data/vins.ts`). Aucun plat, prix
ni mention « végétarien » inventés : seuls les plats que la carte dit
végétariens le sont. Plat du jour 13 €, menu du midi 16 € / 22 € (sauf
week-end et jours fériés). La mention « Origine de la viande bovine :
Europe » est obligatoire, elle reste sur la page carte.

**Réservations : Zenchef en ligne, et le téléphone à côté.** Le module
(`ModuleZenchef.astro`, identifiant dans `maison.ts`) ne se charge qu’au
survol ou au clic d’un bouton Réserver, sans ouverture automatique ni
traceurs Google (`data-disable-gtm`, `data-disable-ga4`) : c’est ce qui
permet de garder un site sans bandeau cookies. Tout lien
`<a href={maison.zenchef.lien} data-reserver>` l’ouvre. La CSP de
`vercel.json` n’autorise que `sdk.zenchef.com` et `bookings.zenchef.com`.
Pas de formulaire maison (groupes, privatisation) : personne ne le
traiterait. Le script Zenchef exige que sa balise porte l’id `zenchef-sdk`.

**Structure et ergonomie reprises de bistrotraoul.fr** à la demande du
patron : jamais ses textes, ses photos ni son code.

**Aucun avis ni chiffre inventé.** La citation vient d’un avis client
publié par les Canailles ; la note Google (4,8 / 147 avis) est datée de
septembre 2026 dans `Avis.astro` et doit être rafraîchie à la main.

**La loi Évin s’applique** : la mention « L’abus d’alcool est dangereux pour la santé » doit rester
dans le pied de page tant que le site parle de vins et de spiritueux.

**Photos : 1 000 px de large maximum** (ce qu’on a reçu). Astro ne les
agrandit pas. Si des originaux plus grands arrivent, garder les noms de
fichiers `NN-description.jpg`.

**Charte du patron (décembre 2026) : rouge `#602020`, beige `#F5F5DC`,
Poppins** (gros titres en gras italique, sous-titres en gras, texte en
medium et gras). Couleurs et polices uniquement via `tokens.css` : aucune
valeur en dur dans les composants.

**Grilles :** `minmax(0, 1fr)`, jamais `1fr` seul.

**Domaine : `lescanailles-begles.fr`, zone DNS chez o2switch**, site servi
par Vercel (A `@` et `www` vers `76.76.21.21`, `www` redirigé vers l’adresse
sans www dans `vercel.json`). Le HSTS reste limité au site, sans
`includeSubDomains` ni `preload` : o2switch sert aussi la messagerie et le
cPanel sur des sous-domaines du même nom.
