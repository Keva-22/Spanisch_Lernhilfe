// Packt den Build (dist/) in eine einzige HTML-Datei: dist/Spanisch-Lernbox.html.
// JS, CSS, Schriften und Icon stecken darin – öffnen per Doppelklick, ohne Internet.
// Nur privat nutzen und nicht weitergeben (Buchinhalte).
import { readFileSync, writeFileSync } from 'node:fs'

const dist = new URL('../dist/', import.meta.url)
const read = (rel) => readFileSync(new URL(rel, dist))
let html = read('index.html').toString('utf8')

// Stylesheet mit eingebetteten Schriften
html = html.replace(/<link rel="stylesheet" crossorigin href="\.\/(assets\/[^"]+\.css)">/, (_, cssPath) => {
  const css = read(cssPath)
    .toString('utf8')
    .replace(/url\(\.\/([^)]+\.woff2)\)/g, (_m, font) => `url(data:font/woff2;base64,${read('assets/' + font).toString('base64')})`)
  return `<style>\n${css}\n</style>`
})

// Skript (inline-Module laufen auch über file://)
html = html.replace(/<script type="module" crossorigin src="\.\/(assets\/[^"]+\.js)"><\/script>/, (_, jsPath) => {
  const js = read(jsPath).toString('utf8').replace(/<\/script/gi, '<\\/script')
  return `<script type="module">\n${js}\n</script>`
})

// Icon
html = html.replace('href="./favicon.svg"', () => `href="data:image/svg+xml;base64,${read('favicon.svg').toString('base64')}"`)

const left = html.match(/(src|href)="\.\/[^"]*"|url\(\.\/[^)]*\)/g)
if (left) throw new Error('Nicht eingebettet: ' + left.join(', '))
writeFileSync(new URL('Spanisch-Lernbox.html', dist), html)
console.log(`dist/Spanisch-Lernbox.html: ${(Buffer.byteLength(html) / 1024 / 1024).toFixed(2)} MB`)
