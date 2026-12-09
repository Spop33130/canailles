// La carte, recopiée de la carte papier remise par le patron le
// 8 décembre 2026. Prix en euros, service compris. Quand la carte papier
// change, c'est ce fichier (et vins.ts pour la cave) qu'on retouche, et
// rien d'autre : la page carte, l'accueil et le JSON-LD en dépendent.
//
// Seule liberté prise avec la carte papier : l'orthographe (« Irish
// coffee », « grattons », accents). Aucun plat ni prix n'est ajouté.

export type Plat = {
  nom: string;
  // La ligne en petit sous le nom, telle qu'écrite sur la carte.
  detail?: string;
  // Poids ou nombre de pièces, quand la carte le précise.
  quantite?: string;
  prix: number;
  vegetarien?: boolean;
};

// Un plat qui se décline selon la garniture, chaque version à son prix.
export type PlatDecline = {
  nom: string;
  variantes: { nom: string; prix: number; vegetarien?: boolean }[];
};

export const menuDuMidi = {
  quand: 'Le midi, sauf le week-end et les jours fériés',
  formules: [
    { composition: 'Entrée + plat du jour, ou plat du jour + dessert', prix: 16 },
    { composition: 'Entrée + plat du jour + dessert + 1 verre de vin', prix: 22 },
  ],
};

export const entrees: Plat[] = [
  { nom: 'Œuf mayonnaise', detail: 'Pickles d’oignon rouge', prix: 4 },
  { nom: 'Velouté de légumes', detail: 'Légumes de saison', prix: 4 },
  { nom: 'Tortilla des Canailles', detail: 'Oignon confit', prix: 4 },
  { nom: 'Poireaux vinaigrette', detail: 'Pickles d’oignon rouge', prix: 4 },
];

// L'encadré « À partager (ou pas !!) » de la carte papier.
export const aPartager: Plat[] = [
  { nom: 'Grattons bordelais', prix: 7 },
  { nom: 'Samoussas veggie', quantite: '4 pièces', prix: 6, vegetarien: true },
  { nom: 'Camembert rôti', prix: 8 },
];

// Même ordre que la carte papier : la colonne de gauche, puis celle de droite.
export const plats: (Plat | PlatDecline)[] = [
  { nom: 'Parmentier de canard', detail: 'Salade verte', prix: 17 },
  { nom: 'Poisson du moment', detail: 'Riz safrané', prix: 20 },
  { nom: 'Entrecôte', detail: 'Frites maison, salade', quantite: '430 g', prix: 24 },
  { nom: 'Poulpe des Canailles', detail: 'Pommes vapeur, tomates, sauce vierge', prix: 26 },
  {
    nom: 'Plat du jour',
    detail: 'Cuisine du jour, produits frais. Sauf le week-end et les jours fériés',
    prix: 13,
  },
  {
    nom: 'Couscous',
    variantes: [
      { nom: 'Végétarien', prix: 14, vegetarien: true },
      { nom: 'Poulet', prix: 18 },
      { nom: 'Agneau', prix: 22 },
      { nom: 'Trois viandes', prix: 25 },
    ],
  },
  {
    nom: 'Tajine végétarien',
    detail: 'Pommes de terre, carottes et légumes de saison',
    prix: 14,
    vegetarien: true,
  },
  { nom: 'Épaule de porcelet', detail: 'Purée maison, salade', quantite: '450 g', prix: 23 },
  { nom: 'Côte de bœuf pour deux', detail: 'Frites maison, salade', quantite: '1,6 kg', prix: 68 },
  {
    nom: 'Daube niçoise',
    detail: 'Collier de bœuf, carottes, concentré de tomates, pommes de terre, vin rouge',
    prix: 17,
  },
];

export const desserts: Plat[] = [
  { nom: 'Riz au lait', prix: 4 },
  { nom: 'Tiramisu', prix: 6 },
  { nom: 'Flan pâtissier', prix: 4 },
  { nom: 'Panna cotta', prix: 4 },
  { nom: 'Baba au rhum', prix: 7 },
  { nom: 'Gâteau au chocolat', prix: 6 },
  { nom: 'Assiette de fromages', prix: 6 },
  { nom: 'Café arrosé', detail: 'Irish coffee, Colonel ou Williamine', prix: 9 },
];

// Date de la carte papier recopiée ici, affichée en bas de la page carte.
export const dateDeLaCarte = '8 décembre 2026';

// Mention obligatoire en restauration (décret du 17 décembre 2002) :
// l'origine de la viande bovine, recopiée du bas de la carte papier.
export const origineViandeBovine = 'Europe';

export const estDecline = (plat: Plat | PlatDecline): plat is PlatDecline => 'variantes' in plat;

// 4 donne « 4 », 3.5 donne « 3,50 » : les centimes n'apparaissent que s'il y en a.
export function prixLisible(prix: number): string {
  return Number.isInteger(prix)
    ? String(prix)
    : prix.toLocaleString('fr-FR', { minimumFractionDigits: 2 });
}

// Le prix suivi de « € », collés par une espace insécable : le symbole ne
// doit jamais partir seul à la ligne suivante (« 22 » puis « € »).
export const prixAvecEuro = (prix: number): string => `${prixLisible(prix)}\u00a0€`;
