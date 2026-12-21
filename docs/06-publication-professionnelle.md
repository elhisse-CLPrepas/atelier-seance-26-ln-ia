# Publication professionnelle S26 — 21 décembre 2026

## Réalisation

- Lanceur Windows `Lancer-S26.cmd` : installation initiale si nécessaire, vérification, compilation et ouverture du serveur local sur 127.0.0.1:4260. Node.js 24 requis. Le serveur est limité à la boucle locale et refuse les chemins hors de `dist`.
- Vite 8.4.5 et grille Bootstrap 5.3.9 intégrés par npm, sans CDN ni JavaScript Bootstrap superflu. Dépendances exactes et lockfile conservés.
- Métadonnées canonical, Open Graph, Twitter et JSON-LD ; contenu introductif disponible dans le HTML avant exécution JavaScript ; robots et sitemap.
- GitHub Actions : installation reproductible, contrôles et build avec base de dépôt, publication de `dist` via l’environnement github-pages. Permissions d’écriture limitées au job de déploiement.
- Dépôt local initialisé sur `main`, distant origin configuré sur le dépôt demandé. Le dépôt distant était vide à l’inspection.

## Contrôles locaux exécutés

- `npm run check` : 35 fichiers conformes au manifeste S25, dix preuves, 38 liens Markdown locaux ; build Vite et métadonnées conformes.
- `npm run recette` : 31 contrôles conformes dans Chromium isolé ; onze rubriques, ressources et ancres, personnalisation, persistance des coches, mobile 390 px sans débordement, dix preuves et quatorze vues de démonstration. Aucune exception JavaScript ni ressource locale en erreur.
- `npm audit --json` : zéro vulnérabilité signalée après actualisation de Vite.
- Le contrôle mobile attend la stabilisation du redimensionnement ; le premier relevé prématuré a été corrigé dans la recette.

## Limites

Pas de lecteur d’écran ni d’appareil mobile physique testé. Le classement SEO n’est pas garanti. Les résultats historiques des anciens ateliers restent datés. Le ZIP candidat n’est pas régénéré. Le lanceur fournit un serveur de présentation locale ; la publication publique est assurée par GitHub Pages.

Les rapports JSON sont conservés dans `rapports/`. Les captures de recette restent locales et sont exclues de Git. L’état du déploiement et la recette publique sont consignés après publication.

## Compatibilité du dépôt Git


Le depot local reste au format SHA-1. Le serveur distant annonce explicitement object-format=sha256. Windows refuse le deplacement de .git. Un depot nu .git-publication-sha256, exclu de Git, recoit donc le meme historique via fast-export/fast-import et sert au push. Les identifiants des commits different ; les fichiers sont identiques. Le script scripts/publier-github.ps1 automatise cette conversion. Aucun fichier non suivi ne fait partie de la publication.

## Publication vérifiée

- Présentation : https://elhisse-clprepas.github.io/atelier-seance-26-ln-ia/
- Workflow réussi : https://github.com/elhisse-CLPrepas/atelier-seance-26-ln-ia/actions/runs/50826285576
- Commit du site déployé côté serveur : `68fa3963c87c61912281769843b922a945ab2d8fc0e97f0fe3ce1c1e4cc3ba18` ; commit source local correspondant : `59192b7`.
- Recette sur la véritable URL publique : 31 contrôles conformes, aucune exception JavaScript ni ressource en erreur. Résultats dans `rapports/recette-public.json`.
- Captures bureau et démonstration inspectées ; aperçu mobile inspecté. Pas de test sur appareil physique ni lecteur d’écran.
- Le premier workflow, fondé sur checkout v4, échouait à récupérer le commit SHA-256. Le workflow corrigé utilise les mêmes versions récentes épinglées des actions que S25, dont checkout v7.0.1 compatible avec ce format.
- Le PNG non suivi `Construire son portfolio professionnel.png`, apparu pendant le travail, est conservé et exclu de ces commits.
- Le commit documentaire de clôture ne modifie pas le site déployé ; son message contient `[skip ci]` pour éviter une nouvelle publication identique.
