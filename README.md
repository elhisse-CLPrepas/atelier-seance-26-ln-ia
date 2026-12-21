# S26 · Synthétiser dans un portfolio professionnel

Challenge 100 Jours LN-IA · Relance Automne 2026 · Module 07

**Séance 26** · lundi 21 décembre 2026

Construisez un portfolio professionnel en neuf parties à partir de 6 à 10 preuves contrôlées. Le site reprend les onze rubriques de l’atelier, la démonstration guidée, le workflow avec Codex et les ressources candidat.

| Séance | Date | Livrable |
| --- | --- | --- |
| S25 | Vendredi 18 décembre 2026 | Sélection de preuves et matrice |
| S26 | Lundi 21 décembre 2026 | Portfolio professionnel V1 |
| S27 | Vendredi 25 décembre 2026 | Pitch et démonstration |
| S28 | Lundi 28 décembre 2026 | Soutenance finale |

## Lancer avec Node.js 24

```bash
npm ci
npm run dev
npm run build
npm run preview
```

Sous PowerShell, utilisez `npm.cmd` si `npm.ps1` est bloqué. Le build statique est généré dans `dist/`. Copiez son contenu sur votre hébergement ou publiez ce dossier via GitHub Pages. Les chemins sont relatifs par défaut.

Le guide [DEMARRAGE-CANDIDAT.md](DEMARRAGE-CANDIDAT.md) détaille la prise en main. Les ressources Markdown en téléchargement sont dans `public/ressources-candidat/`. Le dossier `docs/` conserve les rapports historiques de préparation de l’atelier et leurs dates d’origine.

## Continuité avec S25

La rubrique Démonstration donne accès au cas réel S25 v1.1.0 et à ses dix preuves. Le conducteur de reprise est dans `public/ressources-candidat/CONDUCTEUR-REPRISE-S25-S26.md`. Le diagnostic est dans `docs/05-alignement-s25-s26.md`. Vérification de la copie : `node scripts/verifier-reprise.mjs`. Le ZIP candidat existant n’a pas été régénéré.

## Présentation Windows et publication

Double-cliquez sur `Lancer-S26.cmd`. Node.js 24 est requis. Le premier lancement installe les dépendances si nécessaire, vérifie les sources et le build, puis ouvre la présentation complète sur http://127.0.0.1:4260. Gardez la console ouverte ; Ctrl+C arrête le serveur. Une connexion est nécessaire pour installer les dépendances au premier lancement ; les ressources de présentation sont ensuite servies localement. Les liens externes exigent toujours le réseau.

Le site utilise Vite 8.4.5 et la grille responsive Bootstrap 5.3.9, compilée localement sans CDN. Les métadonnées de référencement sont définies dans `index.html` : canonical, Open Graph, Twitter Card et JSON-LD. `robots.txt` et `sitemap.xml` accompagnent la publication. Ces éléments facilitent l’indexation sans garantir un classement dans les moteurs.

`npm run check` vérifie l’intégrité de la démonstration, compile le site et contrôle les métadonnées. `npm run recette` exécute la recette navigateur sur le serveur local ; installer Chromium avec `npx playwright install chromium`, ou définir `PLAYWRIGHT_CHROMIUM_EXECUTABLE`. Un argument URL permet de vérifier le site public avec le même script.

Le workflow `.github/workflows/pages.yml` construit `dist/` sur les push de `main` et le publie via GitHub Actions, avec le chemin `/atelier-seance-26-ln-ia/`. Aucun dossier `node_modules` ou `dist` n’est versionné. Les documents et le ZIP candidat existants sont conservés avec leurs dates historiques ; le ZIP n’est pas une exportation actualisée de cette présentation.

Dépôt : https://github.com/elhisse-CLPrepas/atelier-seance-26-ln-ia

Site : https://elhisse-clprepas.github.io/atelier-seance-26-ln-ia/

Références techniques : https://vite.dev/guide/static-deploy et https://getbootstrap.com/docs/5.3/customize/

Pour publier apres vos commits locaux : `powershell -ExecutionPolicy Bypass -File scripts/publier-github.ps1`. Le serveur distant demande SHA-256 ; le script convertit uniquement les fichiers et commits suivis vers un depot de publication local distinct, puis pousse main. Le depot de travail initial est conserve.

## Norme visuelle des onze rubriques

La structure LN-IA reprend S25 : sommaire 01–11, rubrique active, action et résultat attendu, précédent/suivant, mode Projection et impression. Les fonds ivoire, cartes blanches, bleu nuit et accents or sont accompagnés des polices locales Inter et Barlow Condensed. Voir `docs/07-norme-visuelle-ln-ia.md` et `AGENTS.md`.
