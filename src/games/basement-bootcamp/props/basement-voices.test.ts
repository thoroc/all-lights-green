import { describe, expect, it } from 'bun:test'
import { loadOriginal } from '../../../../fixtures/oracle'
import { BASEMENT_AUDITOR_TAPPED, BASEMENT_PIP_LINES } from './basement-voices'

describe('the basement voices', () => {
  it("are Pip's and the auditor's lines from the original", () => {
    const { inside } = loadOriginal({ page: 'basement-bootcamp.html', names: [] })
    expect(BASEMENT_PIP_LINES).toEqual(JSON.parse(JSON.stringify(inside('PIPL'))))
    inside('reg = { x: 100, home: 1, tx: 100, st: 1, t: 0 }')
    const said = [0, 1, 2, 3].map(() => inside("poke(100, 110); document.getElementById('sub').textContent"))
    expect(said).toEqual(BASEMENT_AUDITOR_TAPPED.map(line => `THE AUDITOR${line}`))
  })
})
