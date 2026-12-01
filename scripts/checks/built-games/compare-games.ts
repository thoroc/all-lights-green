import { existsSync } from 'node:fs'
import { join } from 'node:path'

export const compareGames = async (vendorDir: string, publicDir: string): Promise<string[]> => {
  const problems: string[] = []
  for await (const name of new Bun.Glob('*.html').scan({ cwd: vendorDir })) {
    const built = join(publicDir, name)
    if (!existsSync(built)) {
      problems.push(`${name} is missing from public/`)
      continue
    }
    const same = Buffer.compare(await Bun.file(join(vendorDir, name)).bytes(), await Bun.file(built).bytes()) === 0
    if (!same) problems.push(`${name} differs from vendor/games`)
  }
  return problems.toSorted()
}
