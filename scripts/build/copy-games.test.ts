import { afterAll, describe, expect, it } from 'bun:test'
import { mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { copyGames } from './copy-games'

describe('copyGames', () => {
  const root = mkdtempSync(join(tmpdir(), 'alg-copy-'))
  afterAll(() => rmSync(root, { recursive: true, force: true }))

  it('copies each game to the root of the output, unchanged, with .nojekyll', async () => {
    mkdirSync(join(root, 'vendor'))
    mkdirSync(join(root, 'public'))
    writeFileSync(join(root, 'vendor/a.html'), '<p>a</p>')
    await copyGames(join(root, 'vendor'), join(root, 'public'))
    expect(readdirSync(join(root, 'public')).toSorted()).toEqual(['.nojekyll', 'a.html'])
    expect(readFileSync(join(root, 'public/a.html'), 'utf8')).toBe('<p>a</p>')
  })
})
