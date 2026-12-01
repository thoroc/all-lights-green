import { afterAll, describe, expect, it } from 'bun:test'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { listSources } from './list-sources'

describe('listSources', () => {
  const root = mkdtempSync(join(tmpdir(), 'alg-sources-'))
  ;['src/hero', 'src/node_modules/x', 'vendor/games', 'public'].forEach(dir =>
    mkdirSync(join(root, dir), { recursive: true }),
  )
  ;[
    'src/main.ts',
    'src/hero/hero-state.ts',
    'src/hero/notes.md',
    'src/node_modules/x/a.ts',
    'vendor/games/g.ts',
    'public/a.ts',
  ].forEach(file => writeFileSync(join(root, file), ''))
  afterAll(() => rmSync(root, { recursive: true, force: true }))

  it('lists TypeScript under the roots, sorted, skipping node_modules, vendor and public', async () =>
    expect(await listSources(['src', 'vendor', 'public'], root)).toEqual(['src/hero/hero-state.ts', 'src/main.ts']))
  it('skips a root that does not exist', async () => expect(await listSources(['nowhere'], root)).toEqual([]))
})
