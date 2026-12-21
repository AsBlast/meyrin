import { index, route, type RouteConfig } from '@react-router/dev/routes';

// Chaque module de page est découpé en un chunk chargé à la demande par React Router.
export default [
  index('../pages/Home.tsx'),
  route('le-club', '../pages/Club.tsx'),
  route('concours', '../pages/Concours.tsx'),
  route('resultats', '../pages/Resultats.tsx'),
  route('competitions', '../pages/Competitions.tsx'),
  route('jeunesse', '../pages/Jeunesse.tsx'),
  route('buvette', '../pages/Buvette.tsx'),
  route('partenaires', '../pages/Partenaires.tsx'),
  route('adhesion', '../pages/Adhesion.tsx'),
  route('espace-membres', '../pages/Membres.tsx'),
  route('acgp', '../pages/Acgp.tsx'),
  route('galerie', '../pages/Galerie.tsx'),
  route('hommages', '../pages/Hommages.tsx'),
  route('mentions-legales', '../pages/Mentions.tsx'),
  route('confidentialite', '../pages/Confidentialite.tsx'),
  route('accessibilite', '../pages/Accessibilite.tsx'),
  route('plan-du-site', '../pages/PlanDuSite.tsx'),
  route('*', '../pages/NotFound.tsx'),
] satisfies RouteConfig;
