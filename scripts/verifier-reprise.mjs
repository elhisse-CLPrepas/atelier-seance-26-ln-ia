import { readFile, access } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import path from 'node:path'
const root = path.resolve('public/demonstration-reelle')
const manifest = JSON.parse(await readFile(path.join(root, 'synchronisation.json'), 'utf8'))
let links = 0
for (const file of manifest.files) {
  const target = path.resolve(root, file.path)
  if (!target.startsWith(root + path.sep)) throw new Error('Chemin hors démonstration')
  const bytes = await readFile(target)
  if (createHash('sha256').update(bytes).digest('hex') !== file.sha256) throw new Error(`Copie différente : ${file.path}`)
  if (file.path.endsWith('.md')) {
    for (const match of bytes.toString('utf8').replace(/`[\s\S]*?`/g, '').matchAll(/\]\(([^)]+)\)/g)) {
      const href = match[1]
      if (/^(?:https?:|mailto:|#)/.test(href)) continue
      await access(path.resolve(path.dirname(target), decodeURIComponent(href.split('#')[0])))
      links++
    }
  }
}
for (let i = 1; i <= 10; i++) await access(path.join(root, `preuves/P${String(i).padStart(2, '0')}.md`))
await access('public/ressources-candidat/CONDUCTEUR-REPRISE-S25-S26.md')
console.log(`${manifest.files.length} fichiers conformes ; 10 preuves présentes ; ${links} liens Markdown locaux accessibles.`)
