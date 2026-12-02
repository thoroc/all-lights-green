import { readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { bundle } from './bundle'
import { compileCss } from './compile-css'
import { inlineGate } from './inline-gate'

// Builds each game in source (a folder named for its page, with index.html, main.ts and styles.css) at the root of
// out: its page, with its gate inlined if it has one, its script as a classic script, and its styles. Returns the pages
// built.
export const buildGames = async (source: string, out: string): Promise<string[]> => {
  const pages = readdirSync(source, { withFileTypes: true })
    .filter(entry => entry.isDirectory() && existsSync(join(source, entry.name, 'index.html')))
    .map(entry => entry.name)
    .toSorted()
  for (const page of pages) {
    const folder = join(source, page)
    writeFileSync(
      join(out, `${page}.html`),
      await inlineGate(folder, page, readFileSync(join(folder, 'index.html'), 'utf8')),
    )
    await bundle(join(folder, 'main.ts'), out, { naming: `${page}.js`, format: 'iife' })
    await compileCss(join(folder, 'styles.css'), join(out, `${page}.css`))
  }
  return pages
}
