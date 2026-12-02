import { afterAll, describe, expect, it } from 'bun:test'
import { mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { buildGames } from './build-games'

describe('buildGames', () => {
  const out = mkdtempSync(join(tmpdir(), 'alg-games-'))
  afterAll(() => rmSync(out, { recursive: true, force: true }))

  it("builds each ported game's script and styles at the root, and its page beside the original in port/", async () => {
    expect(await buildGames('src/games', out)).toEqual(['basement-bootcamp'])
    expect(readdirSync(out).toSorted()).toEqual(['basement-bootcamp.css', 'basement-bootcamp.js', 'port'])
    expect(readdirSync(join(out, 'port'))).toEqual(['basement-bootcamp.html'])
  })
  it('points the page at the site root, so its links and files resolve as they will after the switch-over', () => {
    const page = readFileSync(join(out, 'port/basement-bootcamp.html'), 'utf8')
    expect(page).toContain('<head><base href="../">')
    expect(page).toContain('<script src="basement-bootcamp.js"></script>')
  })
  it("keeps the game's own rules and leaves Tailwind's preflight out", () => {
    const css = readFileSync(join(out, 'basement-bootcamp.css'), 'utf8')
    expect(css).toContain('.win')
    expect(css).not.toContain('@layer base')
  })
})
