# RAPPORT DE BUILD — PACK MVP MINI-SITE SÉANCE 26 — RÉVISION ZIP V2

**Statut :** V1 — À VALIDER  
**Date :** 2026-08-29  
**Pilote humain :** Prof. Abderrahman EL HISSE  
**Finalité :** préparer le pack téléchargeable associé à la future page GitHub Pages

## 1. Produit préparé

```text
Nom du dossier source : pack-mini-site-seance-26-module-07-ln-ia-v1
Nom du ZIP prévu     : pack-mini-site-seance-26-module-07-ln-ia-v2.zip
Type de livrable     : MVP pédagogique Vite
Révision archive     : V2 — liens 3D vers les ressources candidat
Publication distante : non exécutée
```

## 2. Build inclus

Dernier contrôle exécuté avant archivage :

```text
npm.cmd run check
Vite 8.2.2
16 modules transformés
Build réussi
```

Fichiers principaux du build :

```text
dist/index.html
dist/assets/index-FjOdvRNG.css
dist/assets/index-DAiDACsz.js
dist/images/logo-ln-ia.png
dist/images/affiches-s26/Affiche-presentation-s26.png
```

## 3. Contenus importants inclus

- sources Vite dans `src/` ;
- fichiers statiques dans `public/` ;
- build contrôlé dans `dist/` ;
- `package.json` et `package-lock.json` ;
- configuration Vite compatible avec une base relative ;
- `README.md` ;
- `DEMARRAGE-CANDIDAT.md` ;
- logo LN-IA autorisé ;
- affiche de présentation S26 autorisée ;
- matrice, plan éditorial et rapport de contrôles ;
- feuille de route Portfolio ;
- prompt maître Agent Work ;
- index d’utilisation des ressources candidat ;
- copies publiques de la feuille de route et du prompt maître dans `public/ressources-candidat/` ;
- cartes-liens 3D « PROMPT MAÎTRE STANDARD & FEUILLE DE ROUTE PORTFOLIO » ;
- attribution des ressources dans `LICENSE-ASSETS.md`.

## 4. Éléments exclus du ZIP

```text
node_modules/
.git/
.vite/
.env*
*.backup-*
*.log
*.zip
prive/
captures-privees/
credentials.json
tokens.json
```

Les huit sauvegardes de travail présentes localement sont exclues sans être supprimées.

## 5. Utilisation candidat

Le candidat doit :

1. télécharger le ZIP ;
2. l’extraire entièrement ;
3. renommer le dossier extrait ;
4. lire `DEMARRAGE-CANDIDAT.md` ;
5. installer les dépendances avec `npm install` ou `npm.cmd install` ;
6. lancer Vite avec `npm run dev` ou `npm.cmd run dev` ;
7. personnaliser localement le mini-site ;
8. lire les ressources dans `docs/ressources-candidat/` ;
9. respecter les points d’arrêt et validations humaines.

La personnalisation repose sur `localStorage`. Elle n’envoie aucune donnée à un serveur et ne modifie pas les fichiers du pack.

## 6. Contrôles à réaliser après création du ZIP

```text
[ ] ZIP créé à côté du dossier source
[ ] ZIP absent du dossier qu’il archive
[ ] node_modules exclu
[ ] sauvegardes exclues
[ ] secrets et fichiers privés exclus
[ ] README.md présent
[ ] DEMARRAGE-CANDIDAT.md présent
[ ] package.json et package-lock.json présents
[ ] dist/index.html présent
[ ] docs/ présent
[ ] ressources candidat présentes
[ ] logo et affiche présents
[ ] extraction de contrôle réussie
[ ] taille calculée
[ ] SHA-256 calculé
[ ] rapport externe produit à côté du ZIP
```

## 7. Limites

- Ce ZIP est un MVP pédagogique à valider humainement.
- Il n’effectue aucune publication GitHub Pages.
- Il ne contient aucune dépendance installée ; le candidat doit exécuter `npm install`.
- GitHub Pages peut proposer ce ZIP en téléchargement, mais son ajout à la page publique constitue une phase ultérieure distincte.
- L’empreinte du ZIP final sera enregistrée uniquement dans le rapport externe afin d’éviter une archive auto-référente.

```text
RAPPORT BUILD PRÉPARÉ — CRÉATION ET CONTRÔLE DU ZIP AUTORISÉS
```
