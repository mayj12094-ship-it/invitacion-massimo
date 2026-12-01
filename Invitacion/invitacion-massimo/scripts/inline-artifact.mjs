// Une el JavaScript y el CSS dentro de index.html para publicar la invitación
// como artifact de Claude (un solo documento + música + imágenes + evento.ics).
import { readFileSync, writeFileSync, rmSync } from 'node:fs'
import { join } from 'node:path'

const carpeta = 'dist-artifact'
const rutaHtml = join(carpeta, 'index.html')
let html = readFileSync(rutaHtml, 'utf8')

html = html.replace(/<link rel="stylesheet"[^>]*href="\.?\/?(assets\/[^"]+\.css)"[^>]*>/g, (_, archivo) => {
  const css = readFileSync(join(carpeta, archivo), 'utf8')
  return `<style>${css.replace(/<\/style/gi, '<\\/style')}</style>`
})

html = html.replace(/<script type="module"[^>]*src="\.?\/?(assets\/[^"]+\.js)"[^>]*><\/script>/g, (_, archivo) => {
  const js = readFileSync(join(carpeta, archivo), 'utf8')
  return `<script type="module">${js.replace(/<\/script/gi, '<\\/script')}</script>`
})

// El script va al final del body, después del contenedor.
const scripts = []
html = html.replace(/<script type="module">[\s\S]*?<\/script>/g, (bloque) => {
  scripts.push(bloque)
  return ''
})
html = html.replace("</body>", () => `${scripts.join("\n")}\n</body>`)

if (/src="\.?\/?assets\//.test(html) || /href="\.?\/?assets\//.test(html)) {
  throw new Error('Quedaron referencias a assets sin incrustar')
}

writeFileSync(rutaHtml, html)
rmSync(join(carpeta, 'assets'), { recursive: true, force: true })
console.log(`Artifact listo: ${rutaHtml} (${(Buffer.byteLength(html) / 1024).toFixed(0)} KB)`)
