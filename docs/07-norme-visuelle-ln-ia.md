# Harmonisation visuelle S26 — norme LN-IA

## Correction apportée

La présentation précédente possédait onze sections techniques mais seulement six entrées dans le menu principal. Elle ne montrait pas la structure normalisée des ateliers. La palette sombre générale ne reprenait pas non plus la charte claire de S25.

La présentation adopte désormais les onze rubriques préférentielles, dans leur ordre : Accueil, Livrables, Prérequis, Méthode, Démonstration, Atelier pratique, Prompt maître, Contrôle qualité, Exemple, Préparation de S27, Ressources.

- Sommaire complet numéroté 01 à 11, fixe sur bureau et disposé en deux colonnes sur mobile.
- Chaque rubrique porte son numéro, son action, son résultat attendu et des liens précédent/suivant.
- Les anciennes ancres `entrees-s25` et `structure` restent disponibles ; les ancres normalisées sont `prerequis` et `methode`.
- Palette S25 : ivoire #f7f5ef, blanc, bleu nuit #14243c, bleu #244a82 et accents or. Accueil bleu nuit et or.
- Polices Inter et Barlow Condensed reprises des fichiers locaux S25, avec leurs licences OFL.
- Mode Projection et commande Imprimer le support ; les fonctionnalités candidat et le cas réel sont conservés.
- La norme est consignée dans `AGENTS.md` pour les prochaines évolutions.

## Contrôle visuel

Captures inspectées : accueil bureau avec sommaire complet, rubrique Méthode avec surbrillance active et cartes blanches, mobile 390 px avec sommaire en deux colonnes. Les captures restent dans `rapports/` et sont exclues de Git.

Le premier contrôle de rubrique active a révélé un double décalage entre scroll-padding et scroll-margin. Le décalage est maintenant porté uniquement par scroll-padding ; le clic Méthode affiche le repère et active la bonne entrée du sommaire.

Les résultats structurés locaux et publics figurent dans les fichiers de recette. Les contrôles vérifient le nom et l’ordre des rubriques, et non leur seul nombre. Les limites restent : aucun lecteur d’écran ni appareil mobile physique testé.

## Publication confirmée

- Site : https://elhisse-clprepas.github.io/atelier-seance-26-ln-ia/
- Workflow réussi : https://github.com/elhisse-CLPrepas/atelier-seance-26-ln-ia/actions/runs/50832055498
- Commit local : `7c2c32e` ; commit publié : `088543826bfe5298a6d85c9b74bfd50834a8ae420f9975b07e7cbcfacf4d744b`.
- Recettes locale et publique : 56 contrôles conformes chacune, aucune exception JavaScript ni ressource en erreur.
- Les rapports `rapports/recette-local.json` et `rapports/recette-public.json` correspondent à cette harmonisation.
