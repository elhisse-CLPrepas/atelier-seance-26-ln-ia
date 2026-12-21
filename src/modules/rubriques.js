import { rubrics } from '../data/rubriques.js'

export function initRubrics() {
  const main = document.querySelector('#contenu')
  const content = document.createElement('div')
  content.className = 'lesson-content'
  for (const [index, rubric] of rubrics.entries()) {
    const section = main.querySelector(`#${rubric.alias || rubric.id}`)
    if (!section) throw new Error(`Rubrique absente : ${rubric.id}`)
    section.id = rubric.id
    section.dataset.rubric = String(index + 1)
    if (rubric.alias) {
      const alias = document.createElement('span')
      alias.id = rubric.alias
      alias.className = 'legacy-anchor'
      alias.setAttribute('aria-hidden', 'true')
      section.prepend(alias)
    }
    const label = section.querySelector('.eyebrow')
    label.textContent = `Rubrique ${String(index + 1).padStart(2,'0')} / 11 · ${rubric.label}`
    label.classList.add('rubric-label')
    const heading = section.querySelector('h1, h2')
    if (rubric.title) heading.textContent = rubric.title
    const contract = document.createElement('dl')
    contract.className = 'rubric-contract'
    for (const [term, text] of [['Votre action',rubric.action], ['Résultat attendu',rubric.outcome]]) {
      const cell = document.createElement('div')
      const dt = document.createElement('dt')
      const dd = document.createElement('dd')
      dt.textContent = term
      dd.textContent = text
      cell.append(dt,dd)
      contract.append(cell)
    }
    if (index===0) section.querySelector('.hero-layout').after(contract)
    else heading.after(contract)
    const pagination = document.createElement('nav')
    pagination.className = 'rubric-pagination'
    pagination.setAttribute('aria-label', `Navigation après ${rubric.label}`)
    for (const [target, prefix] of [[rubrics[index-1], '← Précédent : '], [rubrics[index+1], 'Suivant : ']]) {
      if (!target) continue
      const a=document.createElement('a')
      a.href=`#${target.id}`
      a.textContent=prefix+target.label
      pagination.append(a)
    }
    section.append(pagination)
    content.append(section)
  }
  const indexNav=document.createElement('nav')
  indexNav.className='section-index'
  indexNav.id='parcours'
  indexNav.setAttribute('aria-label','Les onze rubriques de l’atelier')
  indexNav.innerHTML='<p class="index-heading">Les 11 rubriques</p><p class="index-caption">Synthétiser · prouver · présenter</p><ol></ol>'
  for (const [index,rubric] of rubrics.entries()) {
    const li=document.createElement('li')
    const link=document.createElement('a')
    link.href=`#${rubric.id}`
    link.dataset.rubricLink=''
    const number=document.createElement('span')
    number.textContent=String(index+1).padStart(2,'0')
    number.setAttribute('aria-hidden','true')
    link.append(number,document.createTextNode(rubric.label))
    li.append(link)
    indexNav.querySelector('ol').append(li)
  }
  const print=document.createElement('button')
  print.type='button'
  print.className='index-print'
  print.textContent='Imprimer le support ↗'
  print.addEventListener('click',()=>window.print())
  indexNav.append(print)
  main.classList.add('workspace')
  main.replaceChildren(indexNav,content)
  const topLinks=document.querySelector('#site-header ul')
  topLinks.innerHTML='<li><a href="#accueil">Accueil</a></li><li><a href="#parcours">Les 11 rubriques</a></li><li><a href="#ressources">Ressources</a></li>'
  const projection=document.createElement('button')
  projection.type='button'
  projection.className='projection-button'
  projection.textContent='Projection'
  projection.setAttribute('aria-pressed','false')
  projection.dataset.projection=''
  projection.addEventListener('click',()=>{
    const active=document.documentElement.classList.toggle('is-projection')
    projection.setAttribute('aria-pressed',String(active))
    projection.textContent=active?'Quitter la projection':'Projection'
  })
  document.querySelector('#site-header nav').append(projection)
}
