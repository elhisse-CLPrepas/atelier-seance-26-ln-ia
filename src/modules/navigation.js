export function initNavigation() {
  const links=[...document.querySelectorAll('[data-rubric-link]')]
  const sections=[...document.querySelectorAll('section[data-rubric]')]
  let scheduled=false
  const update=()=>{
    const offset=document.querySelector('#site-header').getBoundingClientRect().height+40
    let current=sections[0]
    for(const section of sections) if(section.getBoundingClientRect().top<=offset) current=section
    for(const link of links) {
      if(link.hash===`#${current.id}`) link.setAttribute('aria-current','location')
      else link.removeAttribute('aria-current')
    }
    scheduled=false
  }
  const schedule=()=>{if(!scheduled){scheduled=true;requestAnimationFrame(update)}}
  addEventListener('scroll',schedule,{passive:true})
  addEventListener('resize',schedule)
  update()
}
