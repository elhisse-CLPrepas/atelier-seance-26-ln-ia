import 'bootstrap/dist/css/bootstrap-grid.min.css'
import './styles/tokens.css'
import './styles/base.css'
import './styles/components.css'
import './styles/responsive.css'
import './styles/ln-ia.css'
import { initRubrics } from './modules/rubriques.js'
import { atelierS26 } from './data/atelier-s26.js'
import { jour } from './data/calendrier.js'
import { paquet } from './data/paquet.js'
import { firstCodexInstruction, workflowPromptMaitre } from './data/workflow-prompt-maitre.js'
import { documents, ressources } from './data/ressources.js'
import { initAccessibility } from './modules/accessibility.js'
import { initChecklist } from './modules/checklist.js'
import { initNavigation } from './modules/navigation.js'
import { initProgression } from './modules/progression.js'
import { initPersonalization } from './modules/personalization.js'

document.documentElement.classList.add('js')

const escapeHtml = (value) => String(value)
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&#039;')

const editionCandidat = import.meta.env.VITE_EDITION_CANDIDAT === 'true'

const publicPath = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`

const list = (items) => `<ul>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`

const checklist = (items, group) => `<ul class="checklist" data-checklist="${group}">${items.map((item, index) => `
  <li><label><input type="checkbox" data-check-id="${group}-${index}"> <span>${escapeHtml(item)}</span></label></li>`).join('')}
</ul>`

const externalLink = (resource) => {
  const local = ['127.0.0.1', 'localhost'].includes(location.hostname)
  const url = local && resource.localUrl ? resource.localUrl : resource.url
  return `<a href="${url}" rel="noopener noreferrer">${escapeHtml(resource.title)} <span class="external-label">(lien externe)</span></a>`
}

const header = document.querySelector('#site-header')
const main = document.querySelector('#contenu')
const footer = document.querySelector('#site-footer')

header.innerHTML = `
  <nav aria-label="Navigation principale">
    <a class="brand" href="#accueil" aria-label="LN-IA — Retour à l’accueil">
      <img class="brand-logo" src="${publicPath('images/logo-ln-ia.webp')}" alt="Logo LN-IA" width="1775" height="887">
      <span>Module 07</span>
    </a>
    <ul>
      <li><a href="#livrables">Livrables</a></li>
      <li><a href="#structure">9 parties</a></li>
      <li><a href="#atelier">Atelier</a></li>
      <li><a href="#prompt-maitre">Prompt maître</a></li>
      <li><a href="#controle">Contrôle</a></li>
      <li><a href="#ressources">Ressources</a></li>
    </ul>
  </nav>`

main.innerHTML = `
  <section id="accueil" class="hero" aria-labelledby="titre-principal">
    <div class="hero-layout">
      <div>
        <p class="eyebrow">Challenge 100 Jours · Relance Automne 2026 · Module 07</p>
        <p class="session-date">Séance 26 · ${jour('s26')}</p>
        <h1 id="titre-principal">${atelierS26.title}</h1>
        <p class="lead">${atelierS26.subtitle}. Transformez vos preuves confirmées en un portfolio clair, vérifiable et adapté à votre destinataire.</p>
      </div>
      <div class="hero-mark" aria-hidden="true"><span>07</span><small>PORTFOLIO</small></div>
    </div>
    <ol class="method" aria-label="Méthode de la séance">${atelierS26.method.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ol>
    <p>Vous ne recommencez pas votre travail. Vous sélectionnez, reliez et expliquez ce que vos productions démontrent réellement. L’IA vous assiste ; vous vérifiez, corrigez et décidez.</p>
    <div class="actions">
      <a class="button" href="#livrables">Commencer l’atelier</a>
      ${externalLink(ressources[0])}
      ${externalLink(ressources[1])}
      ${externalLink(ressources.find((item) => item.key === 'synthese-s26'))}
    </div>
    <aside class="profile-panel" data-profile-panel aria-labelledby="profile-title">
      <div>
        <p class="eyebrow">Votre espace local</p>
        <h2 id="profile-title" class="profile-title" data-profile-greeting>Personnalisez votre atelier</h2>
        <p data-profile-activity></p>
      </div>
      <form class="profile-form" data-profile-form>
        <label for="candidate-name">Nom, prénom ou identifiant d’atelier</label>
        <input id="candidate-name" name="candidateName" type="text" maxlength="80" autocomplete="name" required>
        <label for="candidate-activity">Activité ou projet <span>(facultatif)</span></label>
        <input id="candidate-activity" name="candidateActivity" type="text" maxlength="120">
        <button type="submit">Enregistrer sur cet appareil</button>
      </form>
      <div class="profile-actions">
        <button type="button" data-profile-edit hidden>Modifier</button>
        <button type="button" data-profile-clear hidden>Effacer</button>
      </div>
      <p class="profile-privacy">Aucune donnée n’est envoyée. Évitez toute information sensible.</p>
      <p class="profile-status" data-profile-status role="status" aria-live="polite"></p>
    </aside>
  </section>

  <section id="livrables" aria-labelledby="titre-livrables">
    <p class="eyebrow">01 · Produire</p>
    <h2 id="titre-livrables">Ce que vous allez produire</h2>
    <p>Le portfolio présente votre progression ; la preuve 26 documente sa production et son contrôle.</p>
    <div class="card-grid">${atelierS26.deliverables.map((item) => `
      <article class="card"><h3>${escapeHtml(item.title)}</h3><code>${escapeHtml(item.path)}</code><p>${escapeHtml(item.description)}</p></article>`).join('')}
    </div>
    <p class="note">Le libellé court <code>portfolio-professionnel-v1.md</code> désigne le même portfolio. Ne créez pas un second fichier équivalent.</p>
    <p class="alert"><strong>PORTFOLIO V1 PRÊT ≠ PRÊT POUR LA FINALE</strong></p>
  </section>

  <section id="entrees-s25" aria-labelledby="titre-entrees">
    <p class="eyebrow">02 · Vérifier</p>
    <h2 id="titre-entrees">Entrées provenant de la séance 25</h2>
    <p>Avant d’assembler, contrôlez vos entrées. Cette liste décrit des conditions à vérifier, pas des éléments présumés acquis.</p>
    ${list(atelierS26.prerequisites)}
    <p class="note">On assemble ; on ne recommence pas la sélection. Les productions originales restent à leur emplacement.</p>
    <p>${externalLink(ressources[0])}</p>
  </section>

  <section id="structure" aria-labelledby="titre-structure">
    <p class="eyebrow">03 · Structurer</p>
    <h2 id="titre-structure">Les neuf parties du portfolio</h2>
    <div class="card-grid numbered">${atelierS26.portfolioParts.map(([title, question], index) => `
      <article class="card"><span class="number">${index + 1}</span><h3>${escapeHtml(title)}</h3><p>${escapeHtml(question)}</p></article>`).join('')}
    </div>
    <p class="note">Organisez vos productions par valeur pour le destinataire, non par ordre chronologique.</p>
  </section>

  <section id="demonstration" aria-labelledby="titre-demonstration">
    <p class="eyebrow">04 · Observer</p>
    <h2 id="titre-demonstration">Démonstration guidée en 10 minutes</h2>
    <article class="example" aria-labelledby="titre-cas-reel">
      <h3 id="titre-cas-reel">Poursuivre le cas réel commencé en S25</h3>
      <p>Le Challenge LN-IA est le projet présenté : dix preuves P01–P10 documentent sa conception, ses productions et ses corrections. En S26, nous reprenons la sélection et la matrice pour relire le récit professionnel et son index.</p>
      <div class="actions">
        <a class="button" href="${publicPath('demonstration-reelle/index.html')}">Explorer la démonstration réelle</a>
        <a href="${publicPath('ressources-candidat/CONDUCTEUR-REPRISE-S25-S26.md')}" download>Télécharger le conducteur S26</a>
      </div>
      <ol>
        <li>Reprendre la sélection et la matrice S25, sans recommencer l’inventaire.</li>
        <li>Ouvrir P07 et comparer les deux palettes ainsi que le diff.</li>
        <li>Relier besoin, contribution humaine, assistance de l’IA, contrôle, résultat et limite.</li>
        <li>Relire les neuf parties du portfolio, puis tester l’index P01–P10.</li>
        <li>Documenter la preuve 26 et demander la revue pédagogique du pilote.</li>
      </ol>
      <p><a href="${publicPath('demonstration-reelle/documents/06-portfolio-preuves-v1.md')}">Portfolio hérité de S25</a> · <a href="${publicPath('demonstration-reelle/documents/03-matrice-competences-preuves.md')}">Matrice</a> · <a href="${publicPath('demonstration-reelle/preuves/P07.md')}">Preuve P07</a></p>
      <p class="note">Copie locale de la démonstration S25 v1.1.0, conservée avec ses sources et dates historiques. Les recettes rapportées ne constituent pas de nouveaux tests des anciens ateliers. Ce portfolio du dispositif ne prouve pas les acquis individuels des participants.</p>
    </article>
    <details>
    <summary>Exercice complémentaire : transformer une affiche fictive en paragraphe</summary>
    <p class="alert"><strong>Exemple pédagogique fictif — il ne s’agit pas d’une preuve réelle de candidat.</strong></p>
    <dl>${atelierS26.demonstration.context.map(([term, value]) => `<div><dt>${escapeHtml(term)}</dt><dd>${escapeHtml(value)}</dd></div>`).join('')}</dl>
    <ol class="method" aria-label="Transformation d’une preuve">${atelierS26.demonstration.process.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ol>
    <div class="row g-4">
      <article class="col-12 col-lg-6"><h3>Notes brutes</h3><pre>${escapeHtml(atelierS26.demonstration.rawNotes.join('\n'))}</pre></article>
      <article class="col-12 col-lg-6"><h3>Questions du formateur</h3>${list(atelierS26.demonstration.questions)}</article>
    </div>
    <article class="example"><h3>Paragraphe professionnel obtenu</h3><p>${escapeHtml(atelierS26.demonstration.paragraph)}</p><pre>${escapeHtml(atelierS26.demonstration.reference)}</pre></article>
    <p class="alert"><strong>Fin de l’exemple pédagogique fictif.</strong></p>
    </details>
    <p><strong>À vous :</strong> quelle preuve de votre sélection pouvez-vous transformer maintenant en un paragraphe composé de ces sept éléments ?</p>
  </section>

  <section id="atelier" aria-labelledby="titre-atelier">
    <p class="eyebrow">05 · Pratiquer</p>
    <h2 id="titre-atelier">Atelier pratique — 90 à 120 minutes</h2>
    <div class="table-wrap"><table><caption>Déroulé indicatif — total détaillé : 110 minutes</caption><thead><tr><th>Temps</th><th>Étape</th><th>Résultat attendu</th></tr></thead><tbody>
      ${atelierS26.schedule.map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`).join('')}
    </tbody></table></div>
    <h3>Votre première mise en activité</h3>
    <p>Choisissez une seule preuve et préparez :</p>${checklist(atelierS26.firstActivity, 'premiere-activite')}
    <p class="note">Vos coches restent dans ce navigateur. Aucune donnée n’est envoyée à un serveur. Cette progression ne constitue pas une validation.</p>
  </section>

  <section id="prompt-maitre" aria-labelledby="titre-prompt-maitre">
    <p class="eyebrow">06 · Piloter</p>
    <h2 id="titre-prompt-maitre">Application du prompt maître standard</h2>
    <p>Une seule phase est exécutée à la fois. Après chaque rapport, le candidat et le pilote contrôlent le résultat avant d’autoriser la suite.</p>
    <div class="workflow">${workflowPromptMaitre.map(([phase, action, output, stop]) => `
      <details><summary><strong>Phase ${escapeHtml(phase)}</strong> — ${escapeHtml(action)}</summary><dl><div><dt>Production</dt><dd>${escapeHtml(output)}</dd></div><div><dt>Point d’arrêt humain</dt><dd>${escapeHtml(stop)}</dd></div></dl><p>Aucune phase suivante sans autorisation humaine.</p></details>`).join('')}
    </div>
    <h3>Première instruction prête à copier</h3>
    <pre id="codex-instruction"><code>${escapeHtml(firstCodexInstruction)}</code></pre>
    <button type="button" data-copy-target="codex-instruction">Copier l’instruction</button>
    <p class="copy-status" role="status" aria-live="polite"></p>
    <p class="alert">Git, le push, la Pull Request, la fusion et la publication sont facultatifs et exigent des autorisations humaines distinctes.</p>
  </section>

  <section id="controle" aria-labelledby="titre-controle">
    <p class="eyebrow">07 · Contrôler</p>
    <h2 id="titre-controle">Contrôle de la séance 26</h2>
    <div class="control-grid">
      <article><h3>Fond</h3>${checklist(atelierS26.controls.fond, 'fond')}</article>
      <article><h3>Preuves</h3>${checklist(atelierS26.controls.preuves, 'preuves')}</article>
      <article><h3>Forme et sécurité</h3>${checklist(atelierS26.controls.securite, 'securite')}</article>
      <article><h3>Décision humaine</h3>${list(atelierS26.controls.statuses)}<p><strong>Seul le pilote humain prononce le statut.</strong></p></article>
    </div>
    <p class="note">La checklist indique une progression. « Prévu » annonce une action ; « exécuté » constate sa réalisation ; « contrôlé » renvoie à un test ou une relecture ; « validé » correspond à une décision du pilote.</p>
  </section>

  <section id="exemple" aria-labelledby="titre-exemple">
    <p class="eyebrow">08 · S’inspirer</p>
    <h2 id="titre-exemple">Exemple de portfolio publié</h2>
    <p>Consultez ce portfolio comme une ressource de démonstration. Votre portfolio doit rester fondé sur votre activité, vos preuves et vos propres contrôles.</p>
    <p>${externalLink(ressources[1])}</p>
    <figure class="poster-card">
      <a href="${publicPath('images/affiches-s26/Affiche-presentation-s26.webp')}" aria-label="Ouvrir l’affiche de présentation de la séance 26 en taille réelle">
        <img src="${publicPath('images/affiches-s26/Affiche-presentation-s26.webp')}" alt="Affiche LN-IA de la séance 26 présentant la construction d’un portfolio professionnel à partir de 6 à 10 preuves, avec contrôle et validation humaine" loading="lazy" width="896" height="1792">
      </a>
      <figcaption>
        <strong>Affiche de présentation — Séance 26</strong>
        <span>Une synthèse visuelle du passage des preuves au portfolio professionnel V1.</span>
      </figcaption>
    </figure>
    <p class="note">GitHub Pages reste facultatif. L’affiche illustre la méthode ; elle ne constitue pas une preuve réelle de candidat.</p>
  </section>

  <section id="preparation-s27" aria-labelledby="titre-s27">
    <p class="eyebrow">09 · Préparer la suite</p>
    <h2 id="titre-s27">Préparer la séance 27</h2>
    <p>Atelier pitch et démonstration le ${jour('s27')}. Séance finale du Challenge le ${jour('s28')}.</p>
    ${checklist(atelierS26.s27, 'preparation-s27')}
    <p class="note">Le résultat professionnel souhaité est une intention future. Ne le présentez pas comme un résultat déjà obtenu.</p>
  </section>

  <section id="ressources" aria-labelledby="titre-ressources">
    <p class="eyebrow">10 · Retrouver</p>
    <h2 id="titre-ressources">Ressources et conclusion</h2>
    <div class="resource-flash" aria-labelledby="titre-ressources-candidat">
      <p class="resource-flash-kicker">Documents essentiels · Accès direct</p>
      <h3 id="titre-ressources-candidat">PROMPT MAÎTRE STANDARD &amp; FEUILLE DE ROUTE PORTFOLIO</h3>
      <div class="resource-flash-grid">
        <a class="resource-3d-card resource-3d-card--prompt" href="${publicPath('ressources-candidat/PROMPT-MAITRE-STANDARD-AGENT-WORK-MODULE-07-PORTFOLIO-S25-S26-GITHUB-PAGES-LN-IA-V1.md')}" download="PROMPT-MAITRE-STANDARD-AGENT-WORK-MODULE-07-PORTFOLIO-S25-S26-GITHUB-PAGES-LN-IA-V1.md">
          <span class="resource-3d-icon" aria-hidden="true">01</span>
          <span class="resource-3d-label">PROMPT MAÎTRE STANDARD</span>
          <span class="resource-3d-description">Exécuter le workflow avec Codex, une phase à la fois.</span>
          <span class="resource-3d-action">Télécharger le fichier .md ↓</span>
        </a>
        <a class="resource-3d-card resource-3d-card--roadmap" href="${publicPath('ressources-candidat/FEUILLE-DE-ROUTE-PORTFOLIO-MODULE-07-S25-S26-GITHUB-PAGES-LN-IA-V1.md')}" download="FEUILLE-DE-ROUTE-PORTFOLIO-MODULE-07-S25-S26-GITHUB-PAGES-LN-IA-V1.md">
          <span class="resource-3d-icon" aria-hidden="true">02</span>
          <span class="resource-3d-label">FEUILLE DE ROUTE PORTFOLIO</span>
          <span class="resource-3d-description">Suivre les étapes, les livrables et les validations humaines.</span>
          <span class="resource-3d-action">Télécharger le fichier .md ↓</span>
        </a>
      </div>
      <p class="resource-vscode-note"><strong>Utilisation avec VS Code :</strong> téléchargez le fichier <code>.md</code>, puis ouvrez-le depuis VS Code avec <em>Fichier → Ouvrir un fichier</em>. Les deux documents sont encodés en UTF-8.</p>
      ${editionCandidat ? '' : `<a class="resource-download-card resource-download-card--guide" href="${publicPath('guides/mini-guide-candidat-construire-mini-site-seance-26-ln-ia-v1.pdf')}" download="mini-guide-candidat-construire-mini-site-seance-26-ln-ia-v1.pdf">
        <span class="resource-download-badge" aria-hidden="true">PDF</span>
        <span class="resource-download-content">
          <strong>Mini-guide candidat — Construire le mini-site</strong>
          <span>6 pages · extraction du ZIP, Vite, personnalisation, portfolio et contrôles</span>
          <span>À lire avant de commencer l’atelier.</span>
        </span>
        <span class="resource-download-action">Télécharger le guide ↓</span>
      </a>
      <a class="resource-download-card" href="${publicPath(`telechargements/${paquet.fichier}`)}" download="${paquet.fichier}">
        <span class="resource-download-badge" aria-hidden="true">ZIP</span>
        <span class="resource-download-content">
          <strong>Télécharger le MVP — Mini-site Séance 26</strong>
          <span>Sources Vite, version statique et ressources Markdown · ${paquet.taille}</span>
          <code>SHA-256 : ${paquet.sha256}</code>
        </span>
        <span class="resource-download-action">Télécharger ↓</span>
      </a>`}
      <p class="resource-flash-note">Ces documents sont fournis pour l’atelier. Le prompt maître doit être exécuté phase par phase.</p>
    </div>
    <div class="card-grid">${ressources.map((item) => `<article class="card"><h3>${externalLink(item)}</h3><p>${escapeHtml(item.description)}</p></article>`).join('')}</div>
    <h3>Documents pédagogiques du pack</h3>
    <dl>${documents.map(([title, description]) => `<div><dt>${escapeHtml(title)}</dt><dd>${escapeHtml(description)}</dd></div>`).join('')}</dl>
    <p class="note">Les documents sont présentés par leur rôle. Leur diffusion publique n’est pas autorisée par ce mini-site.</p>
    <blockquote><p>L’IA vous assiste.<br>Vous pilotez, contrôlez et décidez.<br>Rien ne remplace la pratique.</p></blockquote>
  </section>`

footer.innerHTML = `
  <p>LAB-NUMÉRIQUE-IA · Challenge 100 Jours · Relance Automne 2026</p>
  <p>S25 · ${jour('s25')} / S26 · ${jour('s26')} / S27 · ${jour('s27')} / S28 · ${jour('s28')}</p>
  <p>Contenu pédagogique à valider par le pilote humain. Support de présentation S26 · édition du 21 décembre 2026.</p>
  ${editionCandidat ? '' : `<p><a href="${publicPath('guides/mini-guide-candidat-construire-mini-site-seance-26-ln-ia-v1.pdf')}" download="mini-guide-candidat-construire-mini-site-seance-26-ln-ia-v1.pdf">Télécharger le mini-guide PDF candidat</a></p>
  <p><a href="${publicPath(`telechargements/${paquet.fichier}`)}" download="${paquet.fichier}">Télécharger le pack candidat ZIP</a></p>`}
  <p>${externalLink(ressources.find((item) => item.key === 'synthese-s26'))}</p>
  <a href="#accueil">Retour en haut</a>`

initRubrics()
initChecklist()
initAccessibility()
initNavigation()
initProgression()
initPersonalization()
