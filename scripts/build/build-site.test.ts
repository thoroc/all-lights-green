import { afterAll, describe, expect, it } from 'bun:test'
import { mkdtempSync, readdirSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { buildSite } from './build-site'

describe('buildSite', () => {
  const out = mkdtempSync(join(tmpdir(), 'alg-site-'))
  afterAll(() => rmSync(out, { recursive: true, force: true }))

  it('writes the page, its script and styles, the still-vendored Ground Control, and Basement Bootcamp built from source', async () => {
    await buildSite({ source: 'src', games: 'vendor/games', out })
    expect(readdirSync(out).toSorted()).toEqual([
      '.nojekyll',
      'basement-bootcamp.css',
      'basement-bootcamp.html',
      'basement-bootcamp.js',
      'ground-control.html',
      'index.html',
      'main.js',
      'styles.css',
    ])
  })
})
