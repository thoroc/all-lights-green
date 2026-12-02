import { describe, expect, it } from 'bun:test'
import { groundLock } from '../../../../fixtures/journeys'
import { loadOriginal } from '../../../../fixtures/oracle'
import { compileTune } from './compile-tune'
import { OFFICE_FUNK } from './office-funk'

describe('compileTune', () => {
  const { inside } = loadOriginal({ page: 'ground-control.html', names: [], storage: groundLock })
  it("turns the ground floor theme into each step's notes and drums, twice through, as the original's compile", () => {
    expect(JSON.stringify(compileTune(OFFICE_FUNK))).toBe(JSON.stringify(inside('compile(TUNES[0])')))
  })
  it('adds a harmony a third below on the second pass, and the lead sound and level, when a tune asks for them', () => {
    const extra = { harm: true, lt: 'triangle', lv: 0.02 }
    const tune = { ...OFFICE_FUNK, ...extra }
    expect(JSON.stringify(compileTune(tune))).toBe(
      JSON.stringify(inside(`compile(Object.assign({}, TUNES[0], ${JSON.stringify(extra)}))`)),
    )
  })
})
