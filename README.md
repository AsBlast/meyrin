# Meyrin Pétanque 2027

Site du club en React 19 + TypeScript strict, entièrement pré-rendu (SSG), prêt à brancher sur une API.

## Démarrage

Node 22.

```bash
npm ci
cp .env.example .env.local   # renseigner VITE_SITE_URL
npm run dev                  # http://localhost:5173
```

| Script                                        | Rôle                                                                                 |
| --------------------------------------------- | ------------------------------------------------------------------------------------ |
| `npm run build`                               | Pré-rendu, 404.html, sitemap, robots, CSP, budgets (`build/client`)                  |
| `npm run preview`                             | Sert la build comme en production (404 réel, Brotli, cache)                          |
| `npm run lint` / `typecheck` / `format:check` | Qualité                                                                              |
| `npm test`                                    | Tests unitaires (Vitest)                                                             |
| `npm run test:e2e`                            | Playwright + axe (après `build`) ; `npx playwright install chromium webkit` une fois |
| `npm run images`                              | Variantes AVIF/WebP, favicon, image Open Graph, photos de galerie                    |
| `npm run lighthouse`                          | Rapports dans `reports/` (Chrome requis, `preview` non lancé)                        |

## Architecture

```
src/app/         racine, routes, chemins, providers, AuthProvider
src/pages/       une page par route (découpage de code automatique)
src/components/  UI partagée, SEO
src/features/    concours, resultats, club, buvette, galerie, hommages, adhesion
src/services/    apiClient + accès aux données (seule couche qui connaît l'API)
src/hooks/       TanStack Query
src/types/       schémas Zod et types
src/content/     données statiques
src/styles/      tokens et styles globaux
```

## Brancher un backend

Définir `VITE_API_URL`. Contrat attendu (réponses `{ "data": … }`, formes dans `src/types/schemas.ts`) :
`GET /rubriques`, `/concours`, `/resultats`, `/albums`, `POST /adhesions`.

Le serveur doit : revalider chaque entrée, limiter le débit, rejeter le honeypot `website`, restreindre CORS
à l'origine du site, protéger contre le CSRF (jeton ou cookies `SameSite` + contrôle de `Origin`).

Les pages sont pré-rendues **au build** : avec une API, elle doit être joignable pendant le build, et un
nouveau déploiement est nécessaire pour actualiser le HTML indexé.

**Espace membres** : fournir une valeur réelle à `AuthProvider`. `RequireAuth` ne protège que l'affichage ;
les documents doivent être servis par une API qui contrôle les droits, jamais inclus dans le bundle.

## Contenu

- Concours / résultats : `src/content/concours.json`, `resultats.json` (dates `AAAA-MM-JJ`).
  Les données structurées `SportsEvent` sont émises automatiquement.
- Photos : déposer `photos/<id>.jpg` puis `npm run images`, et préciser `image.alt` dans `albums.json`.
  Obtenir l'accord des personnes photographiées (des représentants légaux pour les mineurs).

## Déploiement pas à pas

1. Pousser le dépôt sur GitHub (avec `package-lock.json`).
2. Importer dans **Vercel** (`vercel.json`), **Netlify** (`netlify.toml`) ou **Cloudflare Pages**
   (commande `npm run build`, dossier `build/client`, `NODE_VERSION=22`).
3. Définir `VITE_SITE_URL` (et au besoin `VITE_API_URL`, `VITE_MONITORING_URL`).
4. Associer le domaine, vérifier que HTTP redirige vers HTTPS. HSTS est déjà configuré
   (`includeSubDomains` : vérifier que tous les sous-domaines sont en HTTPS).
5. Les previews par pull request sont natives sur ces trois hébergeurs une fois le dépôt connecté.
6. Sur GitHub : protéger `main` en exigeant le job `quality`.
7. Uptime : créer une sonde sur `/` (UptimeRobot, Better Stack ou équivalent).
8. Search Console : déclarer `/sitemap.xml`.

Pour un serveur Node : `npm run build && node scripts/serve.mjs` derrière un proxy TLS, en y ajoutant
HSTS et `Content-Security-Policy: frame-ancestors 'none'` (voir `vercel.json`).

Il n'y a pas de redirection SPA : chaque route existe en HTML et les URL inconnues reçoivent un vrai 404.

## Dépendances

| Librairie                                                 | Raison                                               |
| --------------------------------------------------------- | ---------------------------------------------------- |
| react, react-dom, react-router, @react-router/node, isbot | UI, routage, pré-rendu                               |
| zod                                                       | Validation des données et du formulaire              |
| @tanstack/react-query                                     | Couche data (cache, états)                           |
| react-hook-form, @hookform/resolvers                      | Formulaire accessible relié à Zod                    |
| web-vitals                                                | Mesure terrain, chargée seulement après consentement |

Développement : Vite, TypeScript, Vitest, Testing Library, jsdom, Playwright, axe, ESLint, Prettier, sharp.

## Choix techniques

- **CSS Modules** (pas de Tailwind) : reprise exacte des valeurs de la maquette.
- **React Router 7 « framework mode »** : `ssr: false` + `prerender`. Le découpage par route y est automatique
  (pas de `lazy()` manuel) ; `Suspense` entoure le contenu.
- **CSP** : injectée en `<meta>` dans chaque page avec les empreintes de ses scripts ; `frame-ancestors`
  par en-tête HTTP. `style-src 'unsafe-inline'` reste nécessaire pour un attribut de style.
- **Erreurs** : collecteur léger vers `VITE_MONITORING_URL`, pas de Sentry (ni piles, ni regroupement).
  Ajouter le SDK si ces fonctions sont nécessaires.

## Conventions

TypeScript strict, aucun `any`, zéro warning, URL avec slash final (`src/app/paths.ts`), pas d'URL d'API
dans les composants, pas de `dangerouslySetInnerHTML`, commits courts à l'impératif.

## Animation

`PetanqueThrow` : tir en SVG/CSS (transformations uniquement), joué une fois en moins de 5 s, avec bouton
« Rejouer ». Désactivé si le visiteur demande moins d'animations.
