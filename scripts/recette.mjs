import { chromium } from 'playwright'
import { rubrics } from '../src/data/rubriques.js'
import assert from 'node:assert/strict'
import { mkdir, writeFile } from 'node:fs/promises'
const url = process.argv[2] || 'http://127.0.0.1:4260/'
const suffix = url.includes('github.io') ? 'public' : 'local'
const browser = await chromium.launch({headless: true, ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE ? {executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE} : {})})
const context = await browser.newContext({viewport:{width:1440,height:1000}, reducedMotion:'reduce'})
const page = await context.newPage()
const errors=[], failures=[], checks=[]
const check=(name, ok)=>{checks.push({name,ok});assert.ok(ok,name)}
page.on('pageerror', e=>errors.push(e.message))
page.on('response', r=>{if(r.status()>=400 && r.url().startsWith(url)) failures.push(r.url())})
await mkdir('rapports', {recursive:true})
try {
  check('Accueil HTTP 200', (await page.goto(url)).status()===200)
  check('Onze rubriques', await page.locator('main section[data-rubric]').count()===11)
  check('Sommaire des onze rubriques', await page.locator('.section-index li').count()===11)
  const rubricIds=await page.locator('main section[data-rubric]').evaluateAll(nodes=>nodes.map(node=>node.id))
  check('Ordre normalise S26', JSON.stringify(rubricIds)===JSON.stringify(rubrics.map(r=>r.id)))
  check('Onze contrats action et resultat', await page.locator('.rubric-contract').count()===11)
  check('Onze navigations precedent suivant', await page.locator('.rubric-pagination').count()===11)
  check('Palette LN-IA claire', await page.evaluate(()=>getComputedStyle(document.documentElement).colorScheme==='light'))
  for(const [index,rubric] of rubrics.entries()) {
    check('Repere '+rubric.label, (await page.locator(`#${rubric.id} .rubric-label`).first().innerText()).includes(`${String(index+1).padStart(2,'0')} / 11`))
  }
  await page.locator('.section-index a[href="#methode"]').click()
  await page.waitForFunction(()=>document.querySelector('.section-index a[href="#methode"]').getAttribute('aria-current')==='location')
  check('Sommaire actif', await page.locator('.section-index a[aria-current="location"]').count()===1)
  await page.locator('[data-projection]').click()
  check('Projection activable', await page.locator('html').evaluate(e=>e.classList.contains('is-projection')))
  check('Sommaire masque en projection', !(await page.locator('.section-index').isVisible()))
  await page.locator('[data-projection]').click()
  check('Retour au parcours', await page.locator('.section-index').isVisible())
  await page.goto(url)
  check('Titre unique', await page.locator('h1').count()===1)
  check('Date S26', (await page.locator('.session-date').innerText()).includes('21 décembre 2026'))
  check('Cas réel', await page.locator('#titre-cas-reel').count()===1)
  check('Métadonnées', await page.locator('meta[property="og:title"]').count()===1)
  const links=await page.locator('a[href]').evaluateAll(nodes=>nodes.map(n=>n.href))
  for(const href of new Set(links)) {
    if(!href.startsWith(url)) continue
    const target=new URL(href)
    if(target.hash && target.pathname===new URL(url).pathname) {
      check('Ancre '+target.hash, await page.locator(target.hash).count()===1)
    } else check('Ressource '+target.pathname, (await context.request.get(href)).ok())
  }
  await page.locator('#candidate-name').fill('Participant test')
  await page.locator('[data-profile-form]').evaluate(form=>form.requestSubmit())
  check('Personnalisation locale', (await page.locator('[data-profile-greeting]').innerText()).includes('Participant test'))
  const box=page.locator('input[type="checkbox"]').first()
  await box.check()
  await page.reload()
  check('Checklist persistante', await page.locator('input[type="checkbox"]').first().isChecked())
  await page.screenshot({path:`rapports/s26-${suffix}-bureau.png`,fullPage:true})
  await page.setViewportSize({width:390,height:844})
  await page.waitForFunction(()=>innerWidth===390)
  await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))))
  check('Mobile sans débordement', await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  await page.screenshot({path:`rapports/s26-${suffix}-mobile.png`,fullPage:true})
  await page.goto(new URL('demonstration-reelle/',url).href)
  check('Dix preuves réelles', await page.locator('.proof').count()===10)
  check('Quatorze vues', await page.locator('.slide').count()===14)
  check('Aucune erreur JavaScript',errors.length===0)
  check('Aucune ressource en erreur',failures.length===0)
} finally {
  await writeFile(`rapports/recette-${suffix}.json`,JSON.stringify({url,date:new Date().toISOString(),checks,errors,failures},null,2))
  await browser.close()
}
console.log(`${checks.length} contrôles conformes (${suffix}).`)
