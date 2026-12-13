import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { copy, paths } from '../src/content/site.js'

// Real HTML entry points let static hosts serve a deep URL or a browser refresh.
const template = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8')
const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
for (const [index, path] of paths.entries()) {
  const [title, description] = copy.pt.meta[index]
  const html = template
    .replace(/<title>.*?<\/title>/, `<title>${escape(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${escape(description)}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${escape(title)}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${escape(description)}`)
  const directory = new URL(`../dist${path === '/' ? '' : path}/`, import.meta.url)
  await mkdir(directory, { recursive: true })
  await writeFile(new URL('index.html', directory), html)
  // Vite preview and hosts with clean-URL support look for /portfolio.html.
  if (path !== '/') await writeFile(new URL(`../dist${path}.html`, import.meta.url), html)
}
await writeFile(new URL('../dist/404.html', import.meta.url), template.replace(/<title>.*?<\/title>/, '<title>404 — Laísa Albuquerque</title>'))
console.log('HTML e metadados gerados para as cinco páginas e página 404.')
