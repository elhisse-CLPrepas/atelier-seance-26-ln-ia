# Diagnostic et alignement S25 → S26

Séance retenue par le pilote : lundi 21 décembre 2026.

## Périmètre examiné

README, configuration Vite, données et interface S26 ; inventaire S25 ; rapport d’intégration S25 ; scénario et support formateur S26 présents dans S25 ; portfolio réel, matrice, P07, rapport qualité et manifeste de synchronisation. La référence explicite fournie est S25 ; la mention S21 n’est pas utilisée pour sélectionner un autre dossier.

## Constats

1. Le programme S26 est cohérent : neuf parties, sélection de six à dix preuves, contrôle humain et préparation S27. Le calendrier existant correspond au choix confirmé du 21 décembre.
2. S25 contient une démonstration réelle v1.1.0 avec dix preuves. S26 présentait seulement le cas fictif d’une affiche : la continuité de démonstration manquait.
3. Le portfolio hérité possède déjà les neuf parties. Son index est réparti entre P01–P07 et un complément P08–P10 ; sa prochaine étape annonce encore S26. Ces points sont à reprendre lors de la relecture animée.
4. La ressource S25 pointait vers un autre nom de dépôt ; elle utilise désormais le nom du dépôt cité dans le rapport d’intégration local.
5. Le ZIP candidat reste une édition antérieure : il n’a pas été régénéré et ne contient pas cette nouvelle reprise. Le mini-guide et les prompts historiques restent conservés.

## Changements réalisés

- Copie autonome dans `public/demonstration-reelle/`, avec manifeste S25, sources et dates conservées ; aucune modification de S25.
- Accès au cas réel en tête de la démonstration S26 ; exercice fictif conservé dans un panneau complémentaire.
- Conducteur téléchargeable de dix minutes, proposition de paragraphe documenté et trame de preuve 26 à compléter.
- Script `node scripts/verifier-reprise.mjs` pour vérifier les empreintes et les liens Markdown hors extraits de code.

## Vérification

- 35 fichiers conformes aux empreintes du manifeste S25.
- Dix fiches P01–P10 présentes ; 38 liens Markdown locaux accessibles.
- `npm ci` et `npm run build` exécutés avec succès.
- Aucun contrôle visuel navigateur effectué sur cette modification. Les recettes navigateur S25 conservées restent historiques.
- Aucune publication distante exécutée ; aucune validation pédagogique ou observation d’animation présumée.
- L’installation signale deux vulnérabilités de dépendances (une élevée, une critique) ; le build réussi ne résout pas ce constat.

## Déroulé conseillé

Ouvrir la rubrique Démonstration, explorer le cas réel, suivre le conducteur, puis demander à chaque candidat de produire son premier paragraphe à partir d’une preuve personnelle. Consolider le portfolio et l’index, compléter la preuve 26 avec les contrôles réellement effectués et préparer les trois messages du pitch S27.
