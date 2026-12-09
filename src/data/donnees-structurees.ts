// Le balisage schema.org du site, injecté en JSON-LD. C'est ce que lisent
// Google (fiche locale, AI Overviews) et les assistants IA quand on leur
// demande « où manger à Bègles » ou « bistrot avec réservation en ligne ».
// Tout vient de maison.ts, carte.ts et vins.ts : rien n'est tapé deux fois.
//
// Deux fiches, une par page :
// - l'accueil porte la fiche Restaurant (adresse, horaires, réservation) ;
// - la page carte porte la carte complète (Menu), que la fiche Restaurant
//   désigne par son identifiant.
//
// Volontairement absent : la note Google. Google ignore les avis qu'un
// commerce publie sur lui-même dans son propre balisage (« self-serving
// reviews ») et peut le considérer comme du spam.
import { maison, horaires } from './maison';
import { menuDuMidi, entrees, aPartager, plats, desserts, estDecline, origineViandeBovine, type Plat } from './carte';
import { cave, type Vin } from './vins';

const identifiantRestaurant = (site: URL) => `${new URL('/', site).href}#restaurant`;
const identifiantCarte = (site: URL) => `${new URL('/la-carte', site).href}#carte`;

const offre = (prix: number) => ({ '@type': 'Offer', price: prix.toFixed(2), priceCurrency: 'EUR' });

// Un plat devient un MenuItem avec son prix. Les plats marqués
// végétariens sur la carte le sont aussi ici : c'est une question que
// l'on pose souvent aux IA.
function article(nom: string, prix: number, options: { description?: string; vegetarien?: boolean } = {}) {
  return {
    '@type': 'MenuItem',
    name: nom,
    ...(options.description && { description: options.description }),
    ...(options.vegetarien && { suitableForDiet: 'https://schema.org/VegetarianDiet' }),
    offers: offre(prix),
  };
}

const depuisPlat = (plat: Plat) =>
  article(plat.nom, plat.prix, {
    description: [plat.detail, plat.quantite].filter(Boolean).join(', ') || undefined,
    vegetarien: plat.vegetarien,
  });

function section(nom: string, articles: object[], description?: string) {
  return {
    '@type': 'MenuSection',
    name: nom,
    ...(description && { description }),
    hasMenuItem: articles,
  };
}

// Un vin a jusqu'à trois prix, un par contenance, en centilitres
// (code « CLT » de la norme UN/CEFACT, celle qu'attend schema.org).
function vin({ domaine, appellation, verre, demiBouteille, bouteille }: Vin) {
  const contenances: [number | undefined, number][] = [
    [verre, 15],
    [demiBouteille, 37.5],
    [bouteille, 75],
  ];
  return {
    '@type': 'MenuItem',
    name: `${domaine}, ${appellation}`,
    offers: contenances
      .filter(([prix]) => prix !== undefined)
      .map(([prix, centilitres]) => ({
        ...offre(prix!),
        eligibleQuantity: { '@type': 'QuantitativeValue', value: centilitres, unitCode: 'CLT' },
      })),
  };
}

// La carte complète, pour la page /la-carte.
export function ficheCarte(site: URL) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Menu',
    '@id': identifiantCarte(site),
    name: `Carte du bistrot ${maison.nom}`,
    url: new URL('/la-carte', site).href,
    inLanguage: 'fr',
    description: `Prix en euros, service compris. Origine de la viande bovine : ${origineViandeBovine}.`,
    hasMenuSection: [
      section(
        'Menu du midi',
        menuDuMidi.formules.map((formule) => article(formule.composition, formule.prix)),
        `${menuDuMidi.quand}.`,
      ),
      section('Entrées', entrees.map(depuisPlat)),
      section('À partager', aPartager.map(depuisPlat)),
      section(
        'Plats',
        // Le couscous se décline : « Couscous poulet », « Couscous agneau », etc.
        // pour rester lisible hors contexte.
        plats.flatMap((plat) =>
          estDecline(plat)
            ? plat.variantes.map((v) =>
                article(`${plat.nom} ${v.nom.toLowerCase()}`, v.prix, { vegetarien: v.vegetarien }),
              )
            : [depuisPlat(plat)],
        ),
      ),
      section('Desserts', desserts.map(depuisPlat)),
      ...cave.map((famille) => section(famille.nom, famille.vins.map(vin))),
    ],
  };
}

// La fiche de l'établissement, pour l'accueil.
export function ficheRestaurant(site: URL) {
  const accueil = new URL('/', site).href;

  return {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    // Identifiant stable de l'établissement, pour que les moteurs relient
    // cette fiche aux autres mentions du même restaurant.
    '@id': identifiantRestaurant(site),
    name: maison.nom,
    // D'autres « Les Canailles » existent (Paris, Chalon-sur-Saône) : le nom
    // avec la ville aide les moteurs à ne pas les confondre.
    alternateName: `${maison.nom} ${maison.ville}`,
    slogan: maison.devise,
    description: `Bistrot à la française à ${maison.ville}, tenu par Khadija et son fils Sabri : menu du midi en semaine, cuisine de saison, couscous et tajines, vins au verre.`,
    url: accueil,
    image: new URL('/og-canailles.jpg', site).href,
    logo: new URL('/apple-touch-icon.png', site).href,
    telephone: maison.telephone.international,
    // « Bistrot » est un type d'établissement, pas une cuisine.
    servesCuisine: ['Française', 'Marocaine'],
    priceRange: '€€',
    currenciesAccepted: 'EUR',
    // schema.org accepte une URL ici : c'est la page de réservation Zenchef.
    acceptsReservations: maison.zenchef.lien,
    potentialAction: {
      '@type': 'ReserveAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: maison.zenchef.lien,
        inLanguage: 'fr',
        actionPlatform: ['https://schema.org/DesktopWebPlatform', 'https://schema.org/MobileWebPlatform'],
      },
      result: { '@type': 'FoodEstablishmentReservation', name: `Réservation d’une table, ${maison.nom}` },
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: maison.adresse.rue,
      postalCode: maison.adresse.codePostal,
      addressLocality: maison.adresse.ville,
      addressRegion: 'Nouvelle-Aquitaine',
      addressCountry: 'FR',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: maison.coordonnees.latitude,
      longitude: maison.coordonnees.longitude,
    },
    hasMap: maison.ficheGoogle,
    amenityFeature: [
      { '@type': 'LocationFeatureSpecification', name: 'Terrasse', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Patio ouvert toute l’année', value: true },
    ],
    sameAs: [maison.ficheGoogle, maison.instagram.url, maison.gaultMillau],
    // Le jeudi ferme à 1 h : schema.org l'écrit « 01:00 », Google comprend
    // que la fermeture tombe le lendemain.
    openingHoursSpecification: horaires
      .filter((h) => h.creneau)
      .map((h) => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: `https://schema.org/${h.code}`,
        opens: h.creneau!.ouvre,
        closes: h.creneau!.ferme === '25:00' ? '01:00' : h.creneau!.ferme,
      })),
    // Google ne suit pas un @id posé sur une autre page : une URL simple.
    hasMenu: new URL('/la-carte', site).href,
  };
}
