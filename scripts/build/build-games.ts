import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { bundle } from './bundle'
import { compileCss } from './compile-css'
import { inlineGate } from './inline-gate'

// Builds each ported game in source (a folder named for its page, with index.html, main.ts and styles.css): its
// script, as a classic script, and its styles at the root of out. While its original is still vendored (a page of the
// same name in vendored), the page goes to out/port/, beside the original the root still serves, with
// <base href="../"> so its links (index.html, the other game) and its own files resolve from the root. Once the
// vendored copy is gone, the switch-over, the page goes to the root as it is. A game's gate, if it has one, is inlined into its page. Returns the pages built.
export const buildGames = async (source: string, out: string, vendored: string): Promise<string[]> => {
  const pages = readdirSync(source, { withFileTypes: true })
    .filter(entry => entry.isDirectory() && existsSync(join(source, entry.name, 'index.html')))
    .map(entry => entry.name)
    .toSorted()
  for (const page of pages) {
    const folder = join(source, page)
    const html = await inlineGate(folder, page, readFileSync(join(folder, 'index.html'), 'utf8'))
    if (existsSync(join(vendored, `${page}.html`))) {
      mkdirSync(join(out, 'port'), { recursive: true })
      writeFileSync(join(out, 'port', `${page}.html`), html.replace('<head>', '<head><base href="../">'))
    } else writeFileSync(join(out, `${page}.html`), html)
    await bundle(join(folder, 'main.ts'), out, { naming: `${page}.js`, format: 'iife' })
    await compileCss(join(folder, 'styles.css'), join(out, `${page}.css`))
  }
  return pages
}
