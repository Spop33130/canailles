// La cave, recopiée de la carte des vins remise le 8 décembre 2026.
// Trois contenances possibles : le verre (15 cl), la demi-bouteille
// (37,5 cl) et la bouteille (75 cl). Une contenance absente de la carte
// papier est absente ici : on n'affiche jamais de prix deviné.
//
// Les appellations sont écrites dans leur orthographe officielle
// (« Côtes-de-Bourg » et non « Côte de Bourg » comme sur la carte).

export type Vin = {
  domaine: string;
  appellation: string;
  verre?: number;
  demiBouteille?: number;
  bouteille?: number;
};

type Famille = { id: string; nom: string; vins: Vin[] };

export const contenances = { verre: '15 cl', demiBouteille: '37,5 cl', bouteille: '75 cl' } as const;

export const cave: Famille[] = [
  {
    id: 'rouges',
    nom: 'Vins rouges',
    vins: [
      { domaine: 'Château Laroche Joubert', appellation: 'Côtes-de-Bourg', verre: 3.5, demiBouteille: 10, bouteille: 19 },
      { domaine: 'Château Coucheroy', appellation: 'Pessac-Léognan', verre: 5, demiBouteille: 13, bouteille: 23 },
      { domaine: 'Château La Peyruche', appellation: 'Cadillac', verre: 4, bouteille: 23 },
      { domaine: 'Château Pipeau', appellation: 'Saint-Émilion', verre: 8, bouteille: 40 },
      { domaine: 'Château d’Artésis', appellation: 'Côtes-du-Rhône', verre: 5, bouteille: 25 },
      { domaine: 'Caiado Reserva', appellation: 'Portugal', verre: 4, bouteille: 20 },
      { domaine: 'Domaine des Rocs', appellation: 'Pic Saint-Loup', verre: 4, bouteille: 28 },
      { domaine: 'Domaine de la Commanderie', appellation: 'Chinon', bouteille: 21 },
      { domaine: 'Domaine de la Brune', appellation: 'Beaumes-de-Venise', verre: 6, bouteille: 38 },
      { domaine: 'Clos du Py', appellation: 'Morgon', bouteille: 27 },
      { domaine: 'Château de Sales', appellation: 'Pomerol', bouteille: 52 },
      { domaine: 'Viento Sur', appellation: 'Malbec', bouteille: 20 },
      { domaine: 'Les Lionnes du Lyonnat', appellation: 'Lussac-Saint-Émilion', bouteille: 20 },
      { domaine: 'Là-Haut', appellation: 'Ventoux', verre: 4, bouteille: 17 },
      { domaine: 'Clos Réal', appellation: 'Côtes-de-Provence', bouteille: 27 },
      { domaine: 'Buena Vista', appellation: 'Californie', bouteille: 26 },
      { domaine: 'Domaine Henri Bourgeois', appellation: 'Sancerre', verre: 4, bouteille: 24 },
      { domaine: 'La Tour de By', appellation: 'Médoc', verre: 6, bouteille: 24 },
      { domaine: 'Domaine Depardon', appellation: 'Brouilly', verre: 5, bouteille: 18 },
    ],
  },
  {
    id: 'blancs',
    nom: 'Vins blancs',
    vins: [
      { domaine: 'L’Orée de la Chênaie', appellation: 'Gascogne', verre: 5, bouteille: 19 },
      { domaine: 'Ropiteau', appellation: 'Chardonnay', verre: 3.5, bouteille: 19 },
      { domaine: 'Domaine Lebrun', appellation: 'Pouilly-Fumé', verre: 6, bouteille: 28 },
      { domaine: 'Domaine de Saint-Romble', appellation: 'Sancerre', verre: 6, bouteille: 28 },
      { domaine: 'La Chablisienne', appellation: 'Petit Chablis', verre: 6, bouteille: 27 },
      { domaine: 'Domaine Henri Bourgeois', appellation: 'Menetou-Salon', verre: 6, bouteille: 27 },
    ],
  },
  {
    id: 'roses',
    nom: 'Vins rosés',
    vins: [
      { domaine: 'La Belle Vie', appellation: 'Côtes-de-Provence', verre: 3.5 },
      { domaine: 'Clos Réal', appellation: 'Côtes-de-Provence', bouteille: 22 },
    ],
  },
  {
    id: 'petillants',
    nom: 'Pétillants',
    vins: [
      { domaine: 'Domaine Jacquart', appellation: 'Champagne brut', bouteille: 50 },
      { domaine: 'Domaine Lateyron', appellation: 'Crémant de Bordeaux', bouteille: 30 },
      { domaine: 'Domaine Giola', appellation: 'Prosecco', bouteille: 27 },
    ],
  },
];
