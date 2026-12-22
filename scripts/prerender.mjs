// Grava o conteúdo da página dentro do HTML publicado, para buscadores e leitores que não rodam JavaScript.
// Roda depois do `vite build`, uma vez por endereço (/, /insta e /whats têm mensagens de WhatsApp diferentes).
import { readFileSync, rmSync, writeFileSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { build } from 'vite'

const raiz = fileURLToPath(new URL('..', import.meta.url))
const temporaria = `${raiz}node_modules/.tmp/prerender`
const VAZIO = '<div id="root"></div>'

await build({
  root: raiz,
  logLevel: 'warn',
  build: { ssr: 'src/entry-server.tsx', outDir: temporaria, emptyOutDir: true, copyPublicDir: false, rolldownOptions: { input: 'src/entry-server.tsx' } },
})

for (const [arquivo, pathname] of [['index', '/'], ['insta', '/insta'], ['whats', '/whats']]) {
  globalThis.window = { location: { pathname, hash: '' } }
  const { render } = await import(`${pathToFileURL(`${temporaria}/entry-server.js`)}?p=${arquivo}`)
  const destino = `${raiz}dist/${arquivo}.html`
  const html = readFileSync(destino, 'utf8')
  if (!html.includes(VAZIO)) throw new Error(`${arquivo}.html não tem ${VAZIO}`)
  const conteudo = render()
  writeFileSync(destino, html.replace(VAZIO, () => `<div id="root">${conteudo}</div>`))
}
rmSync(temporaria, { recursive: true, force: true })
console.log('Texto gravado em index.html, insta.html e whats.html')
