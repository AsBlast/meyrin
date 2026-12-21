# Checklist de conformité

## Vérifié (environnement local, Chromium)

- [x] TypeScript strict sans erreur ; ESLint sans warning
- [x] Tests unitaires et E2E + axe (1440 px, profils iPhone SE et iPad Mini **émulés sous Chromium**)
- [x] Pas de défilement horizontal (320 à 1440 px)
- [x] H1 unique, métadonnées, HTML pré-rendu sur chaque page ; vrai statut 404
- [x] Budgets : JS initial < 180 Ko gzip, CSS < 40 Ko gzip
- [x] Lighthouse mobile simulé : voir `reports/lighthouse.md`
- [x] `npm ci` reproductible ; `npm audit` : 0 vulnérabilité (26.12.2026)

## Non vérifié, à faire avant la mise en ligne

- [ ] Lecteurs d'écran NVDA et VoiceOver
- [ ] Safari / WebKit et appareils réels (la CI lance WebKit pour les profils Apple)
- [ ] INP, TTFB et Core Web Vitals sur le terrain (Lighthouse ne mesure pas l'INP)
- [ ] Exécution de la CI GitHub Actions et d'un déploiement réel
- [ ] Validation des données structurées (Rich Results Test)

## Informations à fournir par le club

- [ ] Nom de domaine (`VITE_SITE_URL`)
- [ ] « Arbères » (maquette, conservé) ou « Arbres » (cahier des charges) ?
- [ ] Mentions légales, contact, hébergeur ; validation de la politique de confidentialité
- [ ] Photos des 4 albums et droit à l'image (mineurs compris)
- [ ] Accord de la famille pour la diffusion de l'avis de décès
- [ ] Contenus « en préparation » : histoire, comité, activités, concours, résultats, etc.
- [ ] Destination du formulaire d'adhésion (backend ou service tiers)
