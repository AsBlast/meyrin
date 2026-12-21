export const site = {
  name: 'Meyrin Pétanque',
  title: 'Meyrin Pétanque 2027',
  venue: 'Boulodrome des Arbères',
  locality: 'Meyrin',
  description: 'Sport, convivialité et partage au Boulodrome des Arbères.',
} as const;

export const externalLinks = {
  acgp: 'https://www.geneve-petanque.com/gp/home.html',
  championnats:
    'https://www.geneve-petanque.com/gp/4_competitions/ch_genevois/championnats_genevois.html',
  histoire: 'https://petanquemeyrin.ch/histoire-du-club/',
  lna: 'https://petanquemeyrin.ch/lna-2023/',
} as const;

export const mainNav = [
  { label: 'Le club', path: '/le-club/' },
  { label: 'Concours', path: '/concours/' },
  { label: 'Résultats', path: '/resultats/' },
  { label: 'Buvette', path: '/buvette/' },
  { label: 'ACGP', path: '/acgp/' },
  { label: 'Galerie', path: '/galerie/' },
  { label: 'Hommages', path: '/hommages/' },
] as const;
