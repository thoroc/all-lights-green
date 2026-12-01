import { existsSync } from 'node:fs'
import { join } from 'node:path'

const SKIPPED = /(^|\/)(node_modules|vendor|public)\//

export const listSources = async (roots: string[], cwd: string): Promise<string[]> => {
  const found: string[] = []
  for (const root of roots) {
    if (!existsSync(join(cwd, root))) continue
    for await (const file of new Bun.Glob('**/*.ts').scan({ cwd: join(cwd, root) })) {
      const path = `${root}/${file}`
      if (!SKIPPED.test(path)) found.push(path)
    }
  }
  return found.toSorted()
}
