import { describe, expect, it, setDefaultTimeout } from 'bun:test'
import { readdirSync } from 'node:fs'
import { projectFiles } from 'archunit'

// ArchUnitTS builds the import graph once; the first rule can take a few seconds under load.
setDefaultTimeout(60_000)

// Barrels (CLAUDE.md): a file outside a folder imports that folder through its index.ts, never a file inside it.
// Only files in the same folder may import each other directly. Every folder under src/, scripts/ and fixtures/
// that has an index.ts is covered, so a new folder is covered as soon as it has a barrel.
describe('every folder is imported through its barrel', () => {
  const folders = ['src', 'scripts', 'fixtures'].flatMap(root =>
    readdirSync(root, { recursive: true, withFileTypes: true })
      .filter(entry => entry.isFile() && entry.name === 'index.ts')
      .map(entry => `${entry.parentPath}`),
  )

  it.each(folders)('%s', async folder => {
    const inside = folder.replaceAll('/', '\\/')
    const violations = await projectFiles('tsconfig.json')
      .inPath(new RegExp(`^(?!${inside}\\/[^/]+\\.ts$)`))
      .shouldNot()
      .dependOnFiles()
      .inPath(new RegExp(`^${inside}\\/(?!index\\.ts$)[^/]+\\.ts$`))
      .check()
    expect(violations.map(v => JSON.stringify(v).match(/"sourceLabel":"([^"]+)"/)?.[1])).toEqual([])
  })
})
