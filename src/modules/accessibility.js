export function initAccessibility() {
  const copyButton = document.querySelector('[data-copy-target]')
  const status = document.querySelector('.copy-status')

  if (!copyButton || !status) return

  copyButton.addEventListener('click', async () => {
    const target = document.querySelector(`#${copyButton.dataset.copyTarget}`)
    if (!target) return

    try {
      await navigator.clipboard.writeText(target.textContent.trim())
      status.textContent = 'Instruction copiée.'
    } catch {
      status.textContent = 'Copie indisponible. Sélectionnez le texte manuellement.'
    }
  })
}
