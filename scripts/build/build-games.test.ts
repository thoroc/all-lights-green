import { afterAll, describe, expect, it } from 'bun:test'
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { buildGames } from './build-games'

describe('buildGames', () => {
  const out = mkdtempSync(join(tmpdir(), 'alg-games-'))
  const vendored = mkdtempSync(join(tmpdir(), 'alg-vendored-'))
  writeFileSync(join(vendored, 'basement-bootcamp.html'), '<p>the original</p>')
  afterAll(() => [out, vendored].forEach(folder => rmSync(folder, { recursive: true, force: true })))

  it("builds each ported game's script and styles at the root, and its page beside its vendored original in port/", async () => {
    expect(await buildGames('src/games', out, vendored)).toEqual(['basement-bootcamp', 'ground-control'])
    expect(readdirSync(out).toSorted()).toEqual([
      'basement-bootcamp.css',
      'basement-bootcamp.js',
      'ground-control.css',
      'ground-control.html',
      'ground-control.js',
      'port',
    ])
    expect(readdirSync(join(out, 'port'))).toEqual(['basement-bootcamp.html'])
  })
  it('points the page at the site root, so its links and files resolve as they will after the switch-over', () => {
    const page = readFileSync(join(out, 'port/basement-bootcamp.html'), 'utf8')
    expect(page).toContain('<head><base href="../">')
    expect(page).toContain('<script src="basement-bootcamp.js"></script>')
  })
  it("inlines a game's gate into its page", () => {
    const page = readFileSync(join(out, 'ground-control.html'), 'utf8')
    expect(page).toContain('location.replace("index.html?locked=1")')
    expect(page).not.toContain('ground-control-gate.js')
  })
  it('builds the page at the root, as it is, once its game has no vendored copy left: the switch-over', async () => {
    const root = mkdtempSync(join(tmpdir(), 'alg-switched-'))
    const none = mkdtempSync(join(tmpdir(), 'alg-vendor-'))
    await buildGames('src/games', root, none)
    expect(readdirSync(root).toSorted()).toEqual([
      'basement-bootcamp.css',
      'basement-bootcamp.html',
      'basement-bootcamp.js',
      'ground-control.css',
      'ground-control.html',
      'ground-control.js',
    ])
    expect(readFileSync(join(root, 'basement-bootcamp.html'), 'utf8')).toBe(
      readFileSync('src/games/basement-bootcamp/index.html', 'utf8'),
    )
    rmSync(root, { recursive: true, force: true })
  })
  it("keeps the game's own rules and leaves Tailwind's preflight out", () => {
    const css = readFileSync(join(out, 'basement-bootcamp.css'), 'utf8')
    expect(css).toContain('.win')
    expect(css).not.toContain('@layer base')
  })
})
