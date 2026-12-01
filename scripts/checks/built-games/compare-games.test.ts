import { afterAll, describe, expect, it } from 'bun:test'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { compareGames } from './compare-games'

describe('compareGames', () => {
  const root = mkdtempSync(join(tmpdir(), 'alg-games-'))
  mkdirSync(join(root, 'vendor'))
  mkdirSync(join(root, 'public'))
  writeFileSync(join(root, 'vendor/a.html'), '<p>a</p>')
  writeFileSync(join(root, 'vendor/b.html'), '<p>b</p>')
  writeFileSync(join(root, 'public/a.html'), '<p>a</p>')
  writeFileSync(join(root, 'public/b.html'), '<p>B</p>')
  afterAll(() => rmSync(root, { recursive: true, force: true }))

  it('reports a game that differs and passes one that matches', async () =>
    expect(await compareGames(join(root, 'vendor'), join(root, 'public'))).toEqual([
      'b.html differs from vendor/games',
    ]))
  it('reports a game missing from the build', async () => {
    rmSync(join(root, 'public/a.html'))
    expect(await compareGames(join(root, 'vendor'), join(root, 'public'))).toContain('a.html is missing from public/')
  })
})
