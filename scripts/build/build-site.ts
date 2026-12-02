import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { buildGames } from './build-games'
import { bundle } from './bundle'
import { clean } from './clean'
import { compileCss } from './compile-css'
import { copyFonts } from './copy-fonts'
import { stampVersion } from './stamp-version'

export type SitePaths = { source: string; out: string; version: string }

// The whole site, every page showing the version: the landing page, its script and styles, both games built from source, and the fonts in fonts/, all at the root of out
// beside index.html (Ground Control's gate sends a player to the relative index.html?locked=1); and .nojekyll, so
// GitHub Pages serves it as it is.
export const buildSite = async ({ source, out, version }: SitePaths): Promise<void> => {
  clean(out)
  writeFileSync(join(out, 'index.html'), stampVersion(readFileSync(join(source, 'index.html'), 'utf8'), version))
  await bundle(join(source, 'main.ts'), out)
  await compileCss(join(source, 'styles.css'), join(out, 'styles.css'))
  await buildGames(join(source, 'games'), out, version)
  copyFonts(join(source, 'fonts'), out)
  writeFileSync(join(out, '.nojekyll'), '')
}
