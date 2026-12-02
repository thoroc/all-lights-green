import { copyFileSync } from 'node:fs'
import { join } from 'node:path'
import { buildGames } from './build-games'
import { bundle } from './bundle'
import { clean } from './clean'
import { compileCss } from './compile-css'
import { copyGames } from './copy-games'

export type SitePaths = { source: string; games: string; out: string }

// The whole site: the page, its script and styles, and the two original games at the root of out, then the ported
// games (their scripts and styles at the root; each page in out/port/ while its original is vendored, at the root
// after the switch-over).
export const buildSite = async ({ source, games, out }: SitePaths): Promise<void> => {
  clean(out)
  copyFileSync(join(source, 'index.html'), join(out, 'index.html'))
  await bundle(join(source, 'main.ts'), out)
  await compileCss(join(source, 'styles.css'), join(out, 'styles.css'))
  await copyGames(games, out)
  await buildGames(join(source, 'games'), out, games)
}
