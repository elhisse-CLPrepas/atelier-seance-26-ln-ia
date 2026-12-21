export function initProgression() {
  const header = document.querySelector('#site-header')
  if (!header) return

  const update = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight
    const percentage = scrollable > 0 ? Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100)) : 0
    header.style.setProperty('--reading-progress', `${percentage}%`)
  }

  update()
  window.addEventListener('scroll', update, { passive: true })
}
