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
  it('bundles a game under its own name as a classic script, with its names kept inside it', async () => {
    writeFileSync(join(root, 'game.ts'), 'const secret = 41\ndocument.title = String(secret + 1)\n')
    await bundle(join(root, 'game.ts'), join(root, 'games'), { naming: 'basement-bootcamp.js', format: 'iife' })
    const code = readFileSync(join(root, 'games/basement-bootcamp.js'), 'utf8')
    const page = { title: '' }
    new Function('document', code)(page)
    expect(page.title).toBe('42')
    expect(code.trimStart().startsWith('(')).toBe(true)
  })
  it('fails on an entry that does not build', async () => {
    writeFileSync(join(root, 'broken.ts'), 'import { nothing } from "./missing"\nnothing()\n')
    await expect(bundle(join(root, 'broken.ts'), join(root, 'out2'))).rejects.toThrow()
  })
})
