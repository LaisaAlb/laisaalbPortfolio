import assert from 'node:assert/strict'
import { readFile, access } from 'node:fs/promises'
import { JSDOM } from 'jsdom'
import { createServer, preview } from 'vite'
import { copy, paths } from '../src/content/site.js'

// Exercise the real React tree in a DOM, including effects and client navigation.
// This intentionally does not claim to replace a browser's visual/layout checks.
const html = await readFile(new URL('../index.html', import.meta.url), 'utf8')
const dom = new JSDOM(html, { url: 'http://localhost/', pretendToBeVisual: true })
const { window } = dom
Object.assign(globalThis, {
  window, document: window.document, localStorage: window.localStorage,
  HTMLElement: window.HTMLElement, Element: window.Element,
  requestAnimationFrame: window.requestAnimationFrame.bind(window),
  cancelAnimationFrame: window.cancelAnimationFrame.bind(window),
  IS_REACT_ACT_ENVIRONMENT: true,
})
Object.defineProperty(globalThis, 'navigator', { configurable: true, value: window.navigator })
window.matchMedia = () => ({ matches: true, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} })
window.scrollTo = () => {}
window.HTMLElement.prototype.scrollIntoView = function () { this.dataset.scrolled = 'true' }
globalThis.IntersectionObserver = class {
  constructor(callback) { this.callback = callback }
  observe(target) { this.callback([{ target, isIntersecting: true, intersectionRatio: 1 }]) }
  unobserve() {}
  disconnect() {}
}
const { createElement, act } = await import('react')
const { createRoot } = await import('react-dom/client')
const { BrowserRouter } = await import('react-router-dom')
const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom' })
let staticServer
let root
const errors = []
const originalError = console.error
console.error = (...args) => { errors.push(args.map(String).join(' ')); originalError(...args) }
let checks = 0
const verify = (condition, label) => { assert.ok(condition, label); checks++ }

try {
  const { default: App } = await vite.ssrLoadModule('/src/App.jsx')
  const { LanguageProvider } = await vite.ssrLoadModule('/src/contexts/LanguageContext.tsx')
  root = createRoot(document.getElementById('root'))
  async function mount(path, language = 'pt') {
    window.history.replaceState({}, '', path)
    localStorage.setItem('language', language)
    await act(async () => {
      root.render(createElement(BrowserRouter, { key: `${path}-${language}` }, createElement(LanguageProvider, null, createElement(App))))
    })
  }
  async function click(element) {
    verify(element, 'Interactive target exists')
    await act(async () => { element.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true, button: 0 })) })
  }
  const normalizedText = element => element.textContent.replace(/\s+/g, ' ').trim()
  for (const language of ['pt', 'en', 'es']) {
    for (const [index, path] of paths.entries()) {
      await mount(path, language)
      verify(document.title === copy[language].meta[index][0], `${language} ${path}: title`)
      verify(document.querySelector('meta[name="description"]').content === copy[language].meta[index][1], `${language} ${path}: description`)
      verify(document.documentElement.lang === ({ pt: 'pt-BR', en: 'en', es: 'es' })[language], `${language} ${path}: document language`)
      verify(document.querySelectorAll('main h1').length === 1, `${language} ${path}: one main heading`)
      verify(document.querySelectorAll('main').length === 1, `${language} ${path}: one main landmark`)
      if (index) verify(normalizedText(document.querySelector('[aria-current="page"]')) === copy[language].nav[index], `${language} ${path}: active navigation`)
      for (const image of document.querySelectorAll('img')) {
        verify(image.hasAttribute('alt') && image.width > 0 && image.height > 0, `${path}: image alt and intrinsic size`)
        await access(new URL(`../public${image.getAttribute('src')}`, import.meta.url))
      }
      for (const anchor of document.querySelectorAll('a[target="_blank"]')) verify(anchor.rel.includes('noopener'), `${path}: external link protection`)
      verify(!document.querySelector('a[href*="seu-repo"]'), `${path}: no placeholder repository`)
    }
  }

  await mount('/')
  const hero = document.querySelector('.split-hero')
  const designSide = hero.querySelector('.split-hero-design')
  const codeSide = hero.querySelector('.split-hero-code')
  const primaryAction = hero.querySelector('.button-primary')
  const pointer = async (target, eventName, pointerType) => {
    const event = new window.MouseEvent(eventName, { bubbles: true, relatedTarget: document.body })
    Object.defineProperty(event, 'pointerType', { value: pointerType })
    await act(async () => { target.dispatchEvent(event) })
  }
  verify(hero.dataset.activeSide === 'none', 'Hero starts without a selected side')
  verify(hero.querySelectorAll('.portrait-highlight[aria-hidden="true"][alt=""]').length === 2, 'Decorative portrait layers are hidden from assistive technology')
  verify(hero.querySelectorAll('.split-hero-portrait > img:not([aria-hidden])').length === 1, 'The portrait has one accessible image description')
  verify([...hero.querySelectorAll('.split-hero-identity, .split-hero-side, .split-hero-portrait, .split-hero-bottom')].every(element => element.style.opacity !== '0'), 'Reduced motion leaves hero content immediately visible')
  await pointer(designSide, 'pointerover', 'touch')
  verify(hero.dataset.activeSide === 'none', 'Touch does not create a persistent portrait hover')
  await pointer(designSide, 'pointerover', 'mouse')
  verify(hero.dataset.activeSide === 'design', 'Mouse highlights the design side')
  await pointer(designSide, 'pointerout', 'mouse')
  verify(hero.dataset.activeSide === 'none', 'Leaving the design area restores the neutral portrait')
  await pointer(codeSide, 'pointerover', 'mouse')
  verify(hero.dataset.activeSide === 'code', 'Mouse highlights the code side')
  await act(async () => { designSide.querySelector('a').focus() })
  verify(hero.dataset.activeSide === 'design', 'Keyboard focus takes priority over pointer hover')
  await act(async () => { primaryAction.focus() })
  verify(hero.dataset.activeSide === 'code', 'Leaving keyboard focus restores the remaining pointer highlight')
  await pointer(codeSide, 'pointerout', 'mouse')
  verify(hero.dataset.activeSide === 'none', 'Leaving both interaction areas clears the highlight')
  await act(async () => { codeSide.querySelector('a').focus() })
  verify(hero.dataset.activeSide === 'code', 'Keyboard can highlight the code side')
  await act(async () => { primaryAction.focus() })
  verify(hero.dataset.activeSide === 'none', 'Moving focus outside the sides clears keyboard highlighting')
  await click(document.querySelector('.button-primary'))
  verify(window.location.pathname === '/portfolio', 'Main CTA opens portfolio')
  verify(document.querySelectorAll('.project-story').length === 5, 'All five projects are present')
  verify(document.querySelector('a[href="https://github.com/ErnandyLucena/devmobile"]'), 'Agenda AI keeps its actual existing repository')
  verify(document.querySelector('.editorial-details summary'), 'Project details use native accessible disclosure')
  verify(document.querySelectorAll('.project-narrative-list').length === 5, 'All projects include context, implementation choices and practice')
  const supportingMaterial = document.querySelector('#projeto-5 .supporting-material')
  verify(supportingMaterial && !supportingMaterial.open, 'Related institutional material is supplementary and initially collapsed')
  verify(supportingMaterial.querySelector('img').alt === copy.pt.imageNote, 'Related image is explicitly identified as ElaProtegida material')
  await click(document.querySelector('.project-directory a[href="/portfolio#projeto-1"]'))
  await act(async () => { await new Promise(resolve => window.requestAnimationFrame(resolve)) })
  verify(window.location.hash === '#projeto-1' && document.activeElement.id === 'projeto-1', 'Project directory navigates and transfers focus to the selected project')
  for (const [index, path] of paths.entries()) {
    if (!index) continue
    await click(document.querySelector(`.navigation-panel nav a[href="${path}"]`))
    verify(window.location.pathname === path, `Navigation to ${path}`)
    verify(document.title === copy.pt.meta[index][0], `Navigation metadata ${path}`)
  }
  await mount('/sobre/')
  verify(document.title === copy.pt.meta[4][0], 'Trailing slash keeps correct metadata')
  const languageSelect = document.querySelector('.language-select')
  await act(async () => {
    languageSelect.value = 'en'
    languageSelect.dispatchEvent(new window.Event('change', { bubbles: true }))
  })
  verify(document.title === copy.en.meta[4][0] && document.documentElement.lang === 'en', 'Language switch updates content and metadata')
  verify(localStorage.getItem('language') === 'en', 'Language preference persists')

  await mount('/educacao')
  verify(document.querySelectorAll('.knowledge-application a').length === 4, 'Knowledge areas link to real applications')
  const course = document.querySelector('.course-details')
  verify(course && !course.open, 'Extended course content starts collapsed')
  await click(course.querySelector('summary'))
  verify(course.open && course.querySelectorAll('li').length > 0, 'Course disclosure opens and preserves its full knowledge list')
  await mount('/experiencias')
  verify(document.querySelectorAll('.experience-group').length === 2 && document.querySelectorAll('.experience-entry').length === 4, 'Professional and collaborative groups preserve all four experiences')
  verify(document.querySelectorAll('.experience-contribution').length === 4, 'Every experience exposes an existing contribution')
  await click(document.querySelector('#experiencia-1 a[href="/portfolio#projeto-5"]'))
  await act(async () => { await new Promise(resolve => window.requestAnimationFrame(resolve)) })
  verify(window.location.pathname === '/portfolio' && document.activeElement.id === 'projeto-5', 'Career entry links to its actual project with focus')

  await mount('/')
  let toggle = document.querySelector('.menu-toggle')
  await click(toggle)
  verify(toggle.getAttribute('aria-expanded') === 'true', 'Menu expanded state')
  verify(document.getElementById(toggle.getAttribute('aria-controls')).classList.contains('is-open'), 'Menu controls linked panel')
  await act(async () => { document.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true })) })
  verify(toggle.getAttribute('aria-expanded') === 'false' && document.activeElement === toggle, 'Escape closes menu and restores focus')
  await click(toggle)
  await click(document.querySelector('.navigation-panel a[href="/educacao"]'))
  toggle = document.querySelector('.menu-toggle')
  verify(toggle.getAttribute('aria-expanded') === 'false', 'Navigation closes mobile menu')
  await click(toggle)
  await act(async () => { document.body.dispatchEvent(new window.Event('pointerdown', { bubbles: true })) })
  verify(toggle.getAttribute('aria-expanded') === 'false', 'Outside interaction closes mobile menu')

  await mount('/portfolio#projeto-2')
  await act(async () => { await new Promise(resolve => window.requestAnimationFrame(resolve)) })
  verify(document.getElementById('projeto-2').dataset.scrolled === 'true', 'Project deep link scrolls to selected project')
  verify(document.activeElement.id === 'projeto-2', 'Project deep link receives focus')
  await mount('/pagina-inexistente')
  verify(document.title.startsWith('404') && document.querySelector('main a[href="/"]'), '404 provides a way home')

  staticServer = await preview({ preview: { host: '127.0.0.1', port: 4175, strictPort: true } })
  for (const [index, path] of paths.entries()) {
    const response = await fetch(`http://127.0.0.1:4175${path}`)
    const page = await response.text()
    verify(response.ok, `Built direct URL ${path}: HTTP 200`)
    verify(page.includes(copy.pt.meta[index][0].replaceAll('&', '&amp;')), `Built direct URL ${path}: specific static title`)
    const refreshed = await fetch(`http://127.0.0.1:4175${path}`)
    verify(refreshed.ok, `Refresh ${path}: HTTP 200`)
  }
  for (const asset of ['/media/laisa-design-code-v2.webp', '/media/laisa-cutout.webp', '/media/laisa-hackathon.jpg', '/fonts/space-grotesk.ttf', '/fonts/dm-sans.ttf', '/fonts/dm-sans-medium.ttf', '/cv/LaisaAlb-PT.pdf', '/cv/LaisaAlb-EN.pdf', '/cv/LaisaAlb-ES.pdf']) {
    const response = await fetch(`http://127.0.0.1:4175${asset}`)
    verify(response.ok && Number(response.headers.get('content-length')) > 0, `Built asset ${asset}`)
  }
  verify(errors.length === 0, 'No React runtime errors or warnings')
  console.log(`${checks} verificações aprovadas: páginas, idiomas, navegação, menu, foco, metadados, arquivos e URLs diretas de produção.`)
  console.log('Limite: o DOM simulado não verifica enquadramento visual, layout responsivo ou execução de animações no navegador.')
} finally {
  if (root) await act(async () => root.unmount())
  console.error = originalError
  if (staticServer) await new Promise(resolve => staticServer.httpServer.close(resolve))
  await vite.close()
  window.close()
}
