import { describe, expect, it } from 'bun:test'
import { readFileSync } from 'node:fs'
import { BASEMENT_SAVE_KEY, GROUND_SAVE_KEY } from './keys'

describe('the save keys match the original games', () => {
  const basement = readFileSync('fixtures/originals/basement-bootcamp.html', 'utf8')
  const ground = readFileSync('fixtures/originals/ground-control.html', 'utf8')

  it('Basement Bootcamp saves under its key', () => expect(basement).toContain(`var KEY = '${BASEMENT_SAVE_KEY}'`))
  it('Ground Control saves under its key', () => expect(ground).toContain(`var KEY = '${GROUND_SAVE_KEY}'`))
  it('both games keep a done map of station id to score', () => {
    expect(basement).toContain('S.done[s.id] = Math.max(S.done[s.id] || 0, sc)')
    expect(ground).toContain('S.done[s.id] = Math.max(S.done[s.id] || 0, sc)')
  })
  it("Ground Control's gate reads the basement key", () => expect(ground).toContain(`'${BASEMENT_SAVE_KEY}'`))
})
