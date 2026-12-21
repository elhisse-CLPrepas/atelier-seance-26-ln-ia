export function initNavigation() {
  const links = [...document.querySelectorAll('nav a[href^="#"]')]
  const sections = links
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean)

  if (!('IntersectionObserver' in window)) return

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return
      links.forEach((link) => {
        const isCurrent = link.getAttribute('href') === `#${entry.target.id}`
        if (isCurrent) link.setAttribute('aria-current', 'location')
        else link.removeAttribute('aria-current')
      })
    })
  }, { rootMargin: '-30% 0px -60%' })

  sections.forEach((section) => observer.observe(section))
}
