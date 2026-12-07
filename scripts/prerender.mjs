import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'
import react from '@vitejs/plugin-react'
import { build } from 'vite'

const root = fileURLToPath(new URL('../', import.meta.url))
const temporary = await mkdtemp(root + '.prerender-')
try {
  await build({
    root,
    configFile: false,
    plugins: [react()],
    publicDir: false,
    build: { ssr: 'src/entry-server.jsx', outDir: temporary },
  })
  const { render } = await import(pathToFileURL(temporary + '/entry-server.js'))
  const indexPath = root + 'dist/index.html'
  const template = await readFile(indexPath, 'utf8')
  const marker = '<div id="root"></div>'
  if (!template.includes(marker)) throw new Error('Portfolio render root not found')
  const output = render()
  const visibleText = output.replace(/<[^>]+>/g, '')
  if (!visibleText.includes('Software Engineer') || !visibleText.includes('Wartiket')) {
    throw new Error('Expected portfolio profile and gallery in generated HTML')
  }
  await writeFile(indexPath, template.replace(marker, () => '<div id="root">' + output + '</div>'))
} finally {
  await rm(temporary, { recursive: true, force: true })
}
