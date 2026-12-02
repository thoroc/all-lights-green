import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { bundle } from './bundle'
import { compileCss } from './compile-css'

// Builds each ported game in source (a folder named for its page, with index.html, main.ts and styles.css): its
// script, as a classic script, and its styles at the root of out, and its page in out/port/, beside the original that
// the root still serves until the switch-over. The page gets <base href="../">, so its links (index.html, the other
// game) and its own files resolve from the root, as they will once it moves there. Returns the pages built.
export const buildGames = async (source: string, out: string): Promise<string[]> => {
  const pages = readdirSync(source, { withFileTypes: true })
    .filter(entry => entry.isDirectory() && existsSync(join(source, entry.name, 'index.html')))
    .map(entry => entry.name)
    .toSorted()
  mkdirSync(join(out, 'port'), { recursive: true })
  for (const page of pages) {
    const folder = join(source, page)
    const html = readFileSync(join(folder, 'index.html'), 'utf8').replace('<head>', '<head><base href="../">')
    writeFileSync(join(out, 'port', `${page}.html`), html)
    await bundle(join(folder, 'main.ts'), out, { naming: `${page}.js`, format: 'iife' })
    await compileCss(join(folder, 'styles.css'), join(out, `${page}.css`))
  }
  return pages
}
