import { afterAll, describe, expect, it } from 'bun:test'
import { mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { buildGames } from './build-games'

describe('buildGames', () => {
  const out = mkdtempSync(join(tmpdir(), 'alg-games-'))
  afterAll(() => rmSync(out, { recursive: true, force: true }))

  it("builds each game's page, script and styles at the root of the site", async () => {
    expect(await buildGames('src/games', out, 'v9.9.9-test')).toEqual(['basement-bootcamp', 'ground-control'])
    expect(readdirSync(out).toSorted()).toEqual([
      'basement-bootcamp.css',
      'basement-bootcamp.html',
      'basement-bootcamp.js',
      'ground-control.css',
      'ground-control.html',
      'ground-control.js',
    ])
    expect(readFileSync(join(out, 'basement-bootcamp.html'), 'utf8')).toBe(
      readFileSync('src/games/basement-bootcamp/index.html', 'utf8').replaceAll('__VERSION__', 'v9.9.9-test'),
    )
  })
  it("inlines a game's gate into its page", () => {
    const page = readFileSync(join(out, 'ground-control.html'), 'utf8')
    expect(page).toContain('location.replace("index.html?locked=1")')
    expect(page).not.toContain('ground-control-gate.js')
  })
  it("keeps the game's own rules and leaves Tailwind's preflight out", () => {
    const css = readFileSync(join(out, 'basement-bootcamp.css'), 'utf8')
    expect(css).toContain('.win')
    expect(css).not.toContain('@layer base')
  })
})
