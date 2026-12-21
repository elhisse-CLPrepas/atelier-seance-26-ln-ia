export const workflowPromptMaitre = Object.freeze([
  ['0', 'Confirmer la racine et diagnostiquer', 'Rapport diagnostic', 'Autoriser l’inventaire'],
  ['1', 'Inventorier sans sélectionner', 'Inventaire M01–M06', 'Confirmer l’existant'],
  ['2', 'Proposer 6 à 10 preuves', 'Sélection V1', 'Accepter ou refuser'],
  ['3', 'Relier compétences et preuves', 'Matrice', 'Contrôler la couverture'],
  ['4', 'Décrire un avant/après', 'Fiche progression', 'Confirmer les faits'],
  ['5', 'Adapter au destinataire', 'Fil professionnel', 'Choisir le récit'],
  ['6', 'Auditer la séance 25', 'Checklist S25', 'Prononcer le statut'],
  ['7', 'Assembler le portfolio', 'Portfolio V1 + index', 'Relire le contenu'],
  ['8', 'Contrôler la séance 26', 'Rapport final S26', 'Valider ou corriger'],
  ['9A', 'Produire une page locale', 'Build local', 'Autoriser Git'],
  ['9B', 'Préparer Git', 'Branche et commit proposés', 'Autoriser commit/push'],
  ['9C', 'Préparer la Pull Request', 'PR documentée', 'Revoir et fusionner'],
  ['9D', 'Publier GitHub Pages', 'URL publique testée', 'Validation finale'],
])

export const firstCodexInstruction = `Lis entièrement le prompt maître du Module 07. N’exécute que la PHASE 0A.
Travaille dans le dossier actuellement ouvert dans VS Code.
Confirme d’abord la racine effective et les consignes AGENTS.md applicables.
N’effectue aucune action Git distante, aucune publication et aucune modification des productions originales.
Après le diagnostic, arrête-toi au point d’arrêt prévu et attends ma validation.`
