# RAPPORT DE CONTRÔLES — PHASE 6

## Mini-site — Séance 26 — Module 07

**Statut :** V1 — À VALIDER  
**Date du contrôle :** 2026-08-28  
**Pilote humain :** Prof. Abderrahman EL HISSE  
**Racine contrôlée :** `SORTIE-PACK-SEANCE-26/pack-mini-site-seance-26-module-07-ln-ia-v1/`

> Ce rapport distingue les contrôles réellement exécutés des contrôles non instrumentés. Il ne prononce aucune validation finale à la place du pilote humain.

## 1. Synthèse

Le mini-site Vite est construit et servi correctement. Les contenus pédagogiques demandés sont présents, le logo LN-IA autorisé est intégré sans modification, les deux liens externes répondent et aucune signature évidente de secret n’a été détectée.

Un contrôle visuel humain a été confirmé par le pilote le 2026-08-28.

Limite restante : aucun navigateur automatisé n’était disponible dans la session Codex. Les erreurs de console et les largeurs exactes 360, 768, 1024 et 1440 px n’ont donc pas été instrumentées automatiquement.

## 2. Environnement contrôlé

```text
Node.js : 24.12.0
npm     : 11.6.2
Vite    : 8.2.2
Système : Windows
```

## 3. Installation propre et dépendances

Commande exécutée :

```text
npm.cmd ci
```

Résultat :

```text
15 paquets installés
16 paquets audités
0 vulnérabilité détectée
```

Un premier essai a rencontré un verrou Windows sur le module natif Rolldown, car le serveur Vite persistant utilisait encore ce fichier. Le processus identifié `11960` a été arrêté, puis `npm.cmd ci` a réussi. Aucun fichier source n’a été supprimé.

## 4. Build de production

Commande exécutée :

```text
npm.cmd run check
```

Résultat :

```text
15 modules transformés
Build réussi en 686 ms
dist/index.html                  0.71 kB | gzip 0.42 kB
dist/assets/index-CuPKKQqA.css  7.98 kB | gzip 2.47 kB
dist/assets/index-CdkkoOFq.js  19.32 kB | gzip 7.22 kB
```

Statut : **CONFORME**.

## 5. Prévisualisation du build

Commande exécutée :

```text
npm.cmd run preview -- --host 127.0.0.1 --port 4173
```

Contrôles HTTP :

| Ressource | Résultat |
|---|---:|
| Page d’accueil du build | 200 |
| JavaScript produit | 200 |
| CSS produit | 200 |
| `images/logo-ln-ia.png` | 200 |

Taille observée du logo servi : `856856` octets.

Statut : **CONFORME**.

## 6. Logo LN-IA et identité visuelle

Le logo a été copié depuis :

```text
SORTIE-portail-V2/public/assets/images/logo-LN-IA.png
```

Vers :

```text
public/images/logo-ln-ia.png
```

Contrôles :

- autorisation explicite du pilote reçue ;
- fichier source non modifié ;
- image copiée sans transformation ;
- texte alternatif présent : `Logo LN-IA` ;
- dimensions intrinsèques déclarées : 1775 × 887 ;
- intégration harmonisée dans la navigation ;
- source et usage documentés dans `LICENSE-ASSETS.md` ;
- aucune affiche non confirmée intégrée.

Statut : **CONFORME — DROITS À CONSERVER SOUS CONTRÔLE HUMAIN**.

## 7. Liens internes et externes

### Liens externes

| URL | Résultat HTTP |
|---|---:|
| `https://elhisse-clprepas.github.io/atelier-seance-25-module-07/` | 200 |
| `https://elhisse-clprepas.github.io/portfolio-formation-ia-ln-ia/` | 200 |

Les liens sont libellés comme externes et n’imposent pas l’ouverture dans une nouvelle fenêtre.

### Liens et ancres internes

- 11 sections sont présentes ;
- un seul `h1` est présent ;
- 10 titres `h2` structurent les sections après l’accueil ;
- la navigation pointe vers des identifiants de section existants ;
- le lien d’évitement pointe vers `#contenu` ;
- le retour en haut pointe vers `#accueil`.

Statut : **CONFORME PAR CONTRÔLE DU CODE ET DU BUILD**.

## 8. Accessibilité et clavier

Éléments contrôlés dans le code :

- HTML en français ;
- un seul titre principal ;
- ordre logique des titres ;
- lien d’évitement ;
- focus visible global ;
- boutons et liens nommés ;
- statut de copie annoncé avec `aria-live` ;
- navigation courante indiquée avec `aria-current` ;
- accordéons natifs `details/summary` utilisables au clavier ;
- checkboxes associées à leurs libellés ;
- texte alternatif du logo ;
- respect de `prefers-reduced-motion` ;
- information non transmise uniquement par la couleur.

Limite : le parcours clavier complet n’a pas été rejoué par navigateur automatisé. Le contrôle visuel humain a été confirmé par le pilote.

Statut : **CONFORME AU NIVEAU DU CODE — TEST CLAVIER HUMAIN À CONSERVER COMME POINT DE VIGILANCE**.

## 9. Responsive et lisibilité

Le code contient :

- une mise en page fluide ;
- une navigation adaptable avec défilement horizontal contrôlé ;
- un passage des grilles à une colonne sur petit écran ;
- une table placée dans un conteneur défilable ;
- une frise verticale sur mobile ;
- une adaptation du logo et du repère graphique ;
- des tailles typographiques avec `clamp()` ;
- des points de rupture à 64 rem et 46 rem.

Le pilote humain a confirmé le contrôle visuel général le 2026-08-28.

Limite : les captures instrumentées aux largeurs exactes 360, 768, 1024 et 1440 px n’ont pas été possibles faute de navigateur disponible dans la session.

Statut : **CONTRÔLÉ PAR LE CODE ET CONFIRMÉ VISUELLEMENT PAR LE PILOTE — MESURES AUTOMATISÉES NON EXÉCUTÉES**.

## 10. Console et JavaScript

Contrôles exécutés :

- compilation de 15 modules sans erreur ;
- génération du bundle JavaScript réussie ;
- chargement HTTP du bundle réussi ;
- absence de `console.error` ajouté dans les sources ;
- checklist locale protégée contre une indisponibilité de `localStorage` ;
- copie dans le presse-papiers dotée d’un retour de secours.

Limite : aucune console de navigateur automatisée n’a pu être ouverte. L’absence totale d’erreurs d’exécution dans tous les navigateurs n’est donc pas déclarée comme vérifiée.

Statut : **BUILD CONFORME — CONSOLE AUTOMATISÉE NON VÉRIFIABLE DANS CETTE SESSION**.

## 11. Données, secrets et chemins

Recherche effectuée sans afficher de valeur sensible :

```text
Fichiers correspondant à une signature évidente de secret : 0
Chemins Windows absolus ou file:// dans dist/ : 0
```

Trois documents internes de traçabilité contiennent la racine de travail Windows :

- `docs/00-rapport-diagnostic.md` ;
- `docs/01-matrice-sources-contenus.md` ;
- `docs/02-plan-editorial-mini-site.md`.

Ces chemins ne sont pas intégrés au build public. Ils devront toutefois être relus avant inclusion éventuelle dans un ZIP diffusé.

La checklist utilise uniquement `localStorage`. Aucun formulaire distant, cookie de suivi, système d’authentification ou appel API n’est présent.

Statut : **CONFORME POUR LE BUILD — RELECTURE DOCUMENTAIRE REQUISE AVANT DIFFUSION DU PACK**.

## 12. Contrôle pédagogique par rapport aux sources

| Exigence | Résultat |
|---|---|
| Finalité de la séance 26 expliquée | Présente |
| Deux livrables centraux | Présents avec noms canoniques |
| Entrées de la séance 25 | Présentes et formulées comme prérequis |
| Neuf parties du portfolio | Présentes |
| Démonstration guidée | Présente et identifiée comme fictive |
| Déroulé 90 à 120 minutes | Présent, total détaillé 110 minutes |
| Prompt maître phases 0 à 9D | Présent avec points d’arrêt humains |
| Contrôle du fond, preuves, forme et sécurité | Présent |
| Statuts humains | Présents sans attribution automatique |
| Préparation de la séance 27 | Présente |
| GitHub Pages facultatif | Mention explicite |
| Résultat observé distingué de l’intention | Rappel présent |
| Données personnelles réelles | Aucune intégrée |

Statut : **CONFORME À LA MATRICE ET AU PLAN ÉDITORIAL VALIDÉS**.

## 13. Fichiers créés ou modifiés pendant cette action

### Créés

- `public/images/logo-ln-ia.png` ;
- `src/main.backup-2026-08-28.js` ;
- `src/styles/components.backup-2026-08-28.css` ;
- `docs/03-rapport-controles.md`.

### Modifiés

- `src/main.js` ;
- `src/styles/components.css` ;
- `src/styles/responsive.css` ;
- `LICENSE-ASSETS.md` ;
- `dist/`, régénéré par Vite.

### Non touchés

- logo source du portail V2 ;
- sources pédagogiques originales ;
- affiches ;
- fichiers candidats ;
- dépôt distant et configuration GitHub Pages.

Les deux fichiers `*.backup-2026-08-28.*` sont des sauvegardes de travail. Ils devront être exclus du ZIP final sans être supprimés, sauf décision humaine contraire.

## 14. Écarts et décisions humaines

### Écarts non bloquants

1. console navigateur automatisée non disponible ;
2. captures exactes 360, 768, 1024 et 1440 px non produites ;
3. chemins locaux présents dans trois rapports internes, mais absents du build ;
4. logo PNG relativement volumineux (`856856` octets), conservé sans transformation pour respecter la source autorisée.

### Décisions requises

Le pilote doit choisir :

- accepter les limites et autoriser la phase 7 ;
- ou demander des corrections et des contrôles supplémentaires.

## 15. Rapport après action

```text
RAPPORT APRÈS ACTION

Phase exécutée :
PHASE 6 — Contrôles techniques et pédagogiques

Racine de travail :
C:\DEV\CHALLENGE-01-Juin-2026\05-PROGRAMME-PEDAGOGIQUE\MODULE-07\SORTIE-PACK-SEANCE-26\pack-mini-site-seance-26-module-07-ln-ia-v1

Sources lues :
Prompt du pack, matrice validée, plan éditorial validé, sources applicatives et build

Fichiers créés :
Logo copié, deux sauvegardes et docs/03-rapport-controles.md

Fichiers modifiés :
src/main.js, composants responsive, LICENSE-ASSETS.md et dist/

Commandes ou contrôles exécutés :
npm ci, npm run check, Vite preview, contrôles HTTP, liens externes, structure, accessibilité, recherche de secrets et comparaison pédagogique

Résultats observés :
Installation, audit, build, prévisualisation, logo et liens conformes ; 0 vulnérabilité ; 0 signature évidente de secret

Éléments non vérifiables :
Console navigateur automatisée et captures instrumentées aux quatre largeurs exactes

Risques ou limites :
Logo PNG volumineux ; chemins locaux dans les rapports internes ; deux sauvegardes à exclure du ZIP

Décisions humaines requises :
Autoriser les corrections ou valider le passage à la phase 7

Prochaine phase proposée :
PHASE 7 — Corriger les écarts confirmés puis valider le build

Statut exact :
MINI-SITE CONTRÔLÉ — CORRECTIONS OU VALIDATION HUMAINE REQUISES
```

```text
MINI-SITE CONTRÔLÉ — CORRECTIONS OU VALIDATION HUMAINE REQUISES
```
