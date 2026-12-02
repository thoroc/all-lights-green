import { describe, expect, it } from 'bun:test'
import { readFileSync } from 'node:fs'
import { inlineGate } from './inline-gate'

describe('inlineGate', () => {
  it("puts a game's gate in its page, before any content, as an inline script, so it runs before anything renders", async () => {
    const page = readFileSync('src/games/ground-control/index.html', 'utf8')
    const built = await inlineGate('src/games/ground-control', 'ground-control', page)
    expect(built).not.toContain('<script src="ground-control-gate.js"></script>')
    const gate = built.indexOf('location.replace("index.html?locked=1")')
    expect([gate > 0, gate < built.indexOf('<h1>')]).toEqual([true, true])
  })
  it('leaves a page with no gate as it is', async () => {
    const page = readFileSync('src/games/basement-bootcamp/index.html', 'utf8')
    expect(await inlineGate('src/games/basement-bootcamp', 'basement-bootcamp', page)).toBe(page)
  })
})
