import { copyFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

// The games go to the root of the site, beside index.html: Ground Control redirects to the relative index.html?locked=1.
export const copyGames = async (gamesDir: string, outDir: string): Promise<void> => {
  for await (const name of new Bun.Glob('*.html').scan({ cwd: gamesDir }))
    copyFileSync(join(gamesDir, name), join(outDir, name))
  writeFileSync(join(outDir, '.nojekyll'), '')
}
