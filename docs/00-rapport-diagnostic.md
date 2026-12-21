# RAPPORT DE DIAGNOSTIC — PHASE 0A

## Pack mini-site — Séance 26 — Module 07

**Statut :** V1 — À VALIDER  
**Cadre :** LAB-NUMÉRIQUE-IA — Challenge 100 Jours  
**Pilote humain :** Prof. Abderrahman EL HISSE  
**Phase observée :** 0A — Diagnostic strictement en lecture seule

## 1. Racine confirmée

```text
C:\DEV\CHALLENGE-01-Juin-2026
```

La racine correspond au périmètre autorisé par le fichier `AGENTS.md`.

## 2. Consignes applicables

Fichier applicable :

```text
C:\DEV\CHALLENGE-01-Juin-2026\AGENTS.md
```

Règles principales :

- aucune suppression ;
- aucun écrasement ;
- aucune installation sans autorisation explicite ;
- aucune publication automatique ;
- sauvegarde avant modification substantielle ;
- rapport après action ;
- validation finale humaine.

## 3. Sources localisées

Les huit catégories de sources nécessaires ont été localisées :

1. support formateur de la séance 26 ;
2. fiche candidat de la séance 26 ;
3. checklist de contrôle de la séance 26 ;
4. modèle de preuve 26 ;
5. scénario de démonstration guidée ;
6. README du pack et README du Module 07 ;
7. feuille de route Portfolio S25–S26 ;
8. prompt maître Agent Work.

Plusieurs supports portent encore le statut `À VALIDER`.

Une source portant `À VALIDER` peut être analysée. Son contenu ne doit pas être présenté comme validé ou publié sans décision explicite du pilote humain.

## 4. Ressources graphiques repérées

Ressources présentes à la racine du Module 07 :

```text
Affiche-portfolio-module07.png
Affiche-presentation-seance-25-MODULE07.png
Affiche-présentation-module-O7.png
couverture-guide-source-module-07.png
```

Logo repéré :

```text
SORTIE-portail-V2/public/assets/images/logo-LN-IA.png
```

Aucune affiche portant explicitement « séance 26 » dans son nom n’a été trouvée.

Avant toute intégration, le pilote humain doit confirmer :

- le logo canonique ;
- les affiches autorisées ;
- les droits de réutilisation ;
- l’utilité pédagogique de chaque image.

## 5. Environnement technique observé

```text
Node.js : v24.12.0
npm     : 11.6.2
```

Une installation locale de Vite `8.2.2` a été repérée dans `SORTIE-portail-V2`.

Cette installation constitue uniquement une référence observée. Elle n’a pas été réutilisée. Aucune dépendance n’a été installée pour le futur pack.

## 6. État Git observé

Branche active :

```text
feat/portfolio-module-07
```

Le dépôt contient déjà plusieurs changements sans rapport direct avec le futur mini-site :

- fichiers modifiés ;
- suppressions dans `07-portfolio/` ;
- dossiers et fichiers non suivis ;
- prompt V1.1 non suivi ;
- sauvegardes HTML non suivies.

Risque principal :

```text
Ne pas utiliser git add .
```

Toute future opération Git devra utiliser une liste blanche explicite de fichiers après autorisation humaine.

## 7. Données sensibles et exclusions

Aucun fichier sensible évident n’a été détecté par son nom parmi les motifs contrôlés :

- fichier `.env` ;
- clé ou certificat ;
- token ou credentials ;
- fichier CSV ou XLSX ;
- base de données.

Ce résultat ne garantit pas encore l’absence de secrets à l’intérieur des fichiers.

Le `.gitignore` du portail existant exclut :

```text
node_modules/
dist/
.vite/
*.log
```

Le futur pack devra aussi exclure :

```text
.env*
.git/
*.zip
fichiers privés
captures privées
secrets
credentials
```

## 8. Risques et éléments non confirmés

- supports S26 encore marqués `À VALIDER` ;
- logo canonique non confirmé ;
- aucune affiche S26 clairement identifiée ;
- droits de réutilisation des visuels non confirmés ;
- dépôt Git déjà fortement modifié ;
- contrôle des secrets limité aux noms de fichiers ;
- contenu interne des fichiers non encore audité.

## 9. Actions réalisées pendant la phase 0A

```text
Fichiers créés : aucun
Fichiers modifiés : aucun
Installation : aucune
Action Git : consultation uniquement
Publication : aucune
```

## 10. Actions réalisées pendant la phase 0B

L’arborescence suivante a été créée sans écrasement :

```text
05-PROGRAMME-PEDAGOGIQUE/
└── MODULE-07/
    └── SORTIE-PACK-SEANCE-26/
        └── pack-mini-site-seance-26-module-07-ln-ia-v1/
            └── docs/
```

Le présent rapport constitue l’unique fichier documentaire attendu pour terminer la phase 0B.

## 11. Décisions humaines encore requises

Le pilote humain doit confirmer :

1. le logo LN-IA canonique ;
2. les affiches autorisées ;
3. les droits de réutilisation ;
4. le maintien des sources marquées `À VALIDER` comme sources provisoires ;
5. l’autorisation de commencer la matrice sources–contenus.

## 12. Statut

```text
DIAGNOSTIC CONSIGNÉ
AUCUN FICHIER VITE CRÉÉ
AUCUNE INSTALLATION
AUCUNE ACTION GIT D’ÉCRITURE
AUCUNE PUBLICATION
```

```text
DIAGNOSTIC CONSIGNÉ — AUTORISATION HUMAINE REQUISE POUR LA MATRICE SOURCES–CONTENUS
```
