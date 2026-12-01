import { afterAll, describe, expect, it } from 'bun:test'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { bundle } from './bundle'

describe('bundle', () => {
  const root = mkdtempSync(join(tmpdir(), 'alg-bundle-'))
  afterAll(() => rmSync(root, { recursive: true, force: true }))

  it('bundles an entry into main.js for the browser', async () => {
    writeFileSync(
      join(root, 'entry.ts'),
      'const greet = (name: string) => `hi ${name}`\ndocument.title = greet("pip")\n',
    )
    await bundle(join(root, 'entry.ts'), join(root, 'out'))
    expect(readFileSync(join(root, 'out/main.js'), 'utf8')).toContain('hi ')
  })
  it('fails on an entry that does not build', async () => {
    writeFileSync(join(root, 'broken.ts'), 'import { nothing } from "./missing"\nnothing()\n')
    await expect(bundle(join(root, 'broken.ts'), join(root, 'out2'))).rejects.toThrow()
  })
})
