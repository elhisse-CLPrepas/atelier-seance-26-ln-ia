# Norme de présentation LN-IA — Challenge Automne

Cette présentation suit les onze rubriques adoptées dans S25, dans cet ordre :

1. Accueil
2. Livrables
3. Prérequis
4. Méthode
5. Démonstration
6. Atelier pratique
7. Prompt maître
8. Contrôle qualité
9. Exemple
10. Préparation de S27 (adapter seulement la séance suivante)
11. Ressources

La norme doit être visible dans la présentation : sommaire complet numéroté 01–11, repère de rubrique, action, résultat attendu et navigation précédent/suivant. La présence de onze sections dans le DOM ne suffit pas. Les définitions communes sont dans `src/data/rubriques.js`.

Conserver le style LN-IA harmonisé avec S25 : fond ivoire, cartes blanches, texte bleu nuit, accents or, accueil bleu nuit, logo et polices locales Inter / Barlow Condensed. La feuille `src/styles/ln-ia.css` porte cette harmonisation. Vérifier le contraste des zones sombres séparément.

Maintenir la démonstration réelle S25–S26, les anciens liens par leurs ancres compatibles et le lanceur Windows. Préserver les dates historiques des preuves. Ne pas inclure les fichiers non suivis du pilote dans un commit sans instruction.

Avant publication : `npm run check`, recette navigateur, inspection visuelle du sommaire et des rubriques sur bureau et mobile, test du mode Projection. La recette doit contrôler les noms et leur ordre, les onze contrats, les onze paginations et la rubrique active.

Le dépôt local de travail est SHA-1 ; le serveur distant annonce SHA-256. Pour pousser les commits versionnés, utiliser `powershell -ExecutionPolicy Bypass -File scripts/publier-github.ps1`. Le dépôt nu de publication reste exclu de Git. Le workflow déploie main sur GitHub Pages.
