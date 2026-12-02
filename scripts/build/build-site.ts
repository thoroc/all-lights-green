import { copyFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { buildGames } from './build-games'
import { bundle } from './bundle'
import { clean } from './clean'
import { compileCss } from './compile-css'

export type SitePaths = { source: string; out: string }

// The whole site: the landing page, its script and styles, and both games, built from source, all at the root of out
// beside index.html (Ground Control's gate sends a player to the relative index.html?locked=1); and .nojekyll, so
// GitHub Pages serves it as it is.
export const buildSite = async ({ source, out }: SitePaths): Promise<void> => {
  clean(out)
  copyFileSync(join(source, 'index.html'), join(out, 'index.html'))
  await bundle(join(source, 'main.ts'), out)
  await compileCss(join(source, 'styles.css'), join(out, 'styles.css'))
  await buildGames(join(source, 'games'), out)
  writeFileSync(join(out, '.nojekyll'), '')
}
