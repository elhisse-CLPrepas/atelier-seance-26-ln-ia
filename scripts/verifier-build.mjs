import { readFile, access } from 'node:fs/promises'
import { resolve } from 'node:path'
const html = await readFile('dist/index.html', 'utf8')
for (const token of ['rel="canonical"', 'og:title', 'application/ld+json', 'twitter:card', 'lang="fr"']) {
  if (!html.includes(token)) throw new Error(`Métadonnée absente : ${token}`)
}
JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])
for (const file of ['robots.txt', 'sitemap.xml', '.nojekyll', 'demonstration-reelle/index.html', 'guides/mini-guide-candidat-construire-mini-site-seance-26-ln-ia-v1.pdf']) await access(resolve('dist', file))
console.log('Build : métadonnées, JSON-LD, indexation, démonstration et guide conformes.')
