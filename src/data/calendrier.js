export const calendrier = Object.freeze({
  s25: { date: '2026-12-18', libelle: 'vendredi 18 décembre 2026' },
  s26: { date: '2026-12-21', libelle: 'lundi 21 décembre 2026' },
  s27: { date: '2026-12-25', libelle: 'vendredi 25 décembre 2026' },
  s28: { date: '2026-12-28', libelle: 'lundi 28 décembre 2026' },
})

export const jour = (seance) => {
  const { date, libelle } = calendrier[seance]
  return `<time datetime="${date}">${libelle}</time>`
}
