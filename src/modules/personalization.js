const storageKey = 'lnia-s26-profile-v1'

function readProfile() {
  try {
    return JSON.parse(localStorage.getItem(storageKey) || 'null')
  } catch {
    return null
  }
}

function writeProfile(profile) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(profile))
    return true
  } catch {
    return false
  }
}

function clearProfile() {
  try {
    localStorage.removeItem(storageKey)
  } catch {
    // L’interface est tout de même réinitialisée.
  }
}

export function initPersonalization() {
  const panel = document.querySelector('[data-profile-panel]')
  const form = document.querySelector('[data-profile-form]')
  const greeting = document.querySelector('[data-profile-greeting]')
  const activityOutput = document.querySelector('[data-profile-activity]')
  const editButton = document.querySelector('[data-profile-edit]')
  const clearButton = document.querySelector('[data-profile-clear]')
  const status = document.querySelector('[data-profile-status]')

  if (!panel || !form || !greeting || !activityOutput || !editButton || !clearButton || !status) return

  const nameInput = form.elements.candidateName
  const activityInput = form.elements.candidateActivity

  const render = (profile) => {
    const hasProfile = Boolean(profile?.name)
    panel.dataset.profileState = hasProfile ? 'saved' : 'editing'
    greeting.textContent = hasProfile ? `Bienvenue, ${profile.name}` : 'Personnalisez votre atelier'
    activityOutput.textContent = profile?.activity ? `Activité ou projet : ${profile.activity}` : ''
    form.hidden = hasProfile
    editButton.hidden = !hasProfile
    clearButton.hidden = !hasProfile
    if (hasProfile) {
      nameInput.value = profile.name
      activityInput.value = profile.activity || ''
    }
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault()
    const profile = {
      name: nameInput.value.trim().slice(0, 80),
      activity: activityInput.value.trim().slice(0, 120),
    }

    if (!profile.name) {
      status.textContent = 'Indiquez un nom ou un identifiant d’atelier.'
      nameInput.focus()
      return
    }

    const saved = writeProfile(profile)
    render(profile)
    status.textContent = saved
      ? 'Personnalisation enregistrée uniquement sur cet appareil.'
      : 'Personnalisation appliquée pour cette visite, mais le stockage local est indisponible.'
  })

  editButton.addEventListener('click', () => {
    form.hidden = false
    panel.dataset.profileState = 'editing'
    status.textContent = 'Modifiez les informations puis enregistrez.'
    nameInput.focus()
  })

  clearButton.addEventListener('click', () => {
    clearProfile()
    form.reset()
    render(null)
    status.textContent = 'Personnalisation effacée de cet appareil.'
    nameInput.focus()
  })

  render(readProfile())
}
