export function initChecklist() {
  const storageKey = 'lnia-s26-checklist-v1'
  const inputs = [...document.querySelectorAll('[data-check-id]')]

  let savedState = {}
  try {
    savedState = JSON.parse(localStorage.getItem(storageKey) || '{}')
  } catch {
    savedState = {}
  }

  inputs.forEach((input) => {
    input.checked = Boolean(savedState[input.dataset.checkId])
    input.addEventListener('change', () => {
      savedState[input.dataset.checkId] = input.checked
      try {
        localStorage.setItem(storageKey, JSON.stringify(savedState))
      } catch {
        // La checklist reste utilisable même si le stockage local est indisponible.
      }
    })
  })
}
