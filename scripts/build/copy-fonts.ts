import { cpSync, mkdirSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

// Copies the site's fonts, their stylesheet and their licences from source into out's fonts folder, leaving out the
// folder's README.
export const copyFonts = (source: string, out: string): void => {
  mkdirSync(join(out, 'fonts'))
  for (const name of readdirSync(source).filter(file => file !== 'README.md'))
    cpSync(join(source, name), join(out, 'fonts', name))
}
