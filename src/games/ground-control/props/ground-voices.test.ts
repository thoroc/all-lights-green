import { describe, expect, it } from 'bun:test'
import { groundLock } from '../../../../fixtures/journeys'
import { loadOriginal, originalSnippet } from '../../../../fixtures/oracle'
import { GROUND_AUDITOR_TAPPED, GROUND_PIP_LINES } from './ground-voices'

describe("Ground Control's voices", () => {
  it("are the original's lines for Pip and for the auditor when tapped", () => {
    const { inside } = loadOriginal({ page: 'ground-control.html', names: [], storage: groundLock })
    const tapped = originalSnippet('ground-control.html', "say('THE AUDITOR', [", '][')
    expect([GROUND_PIP_LINES, GROUND_AUDITOR_TAPPED]).toEqual([
      JSON.parse(JSON.stringify(inside('PIPL'))),
      JSON.parse(`${tapped.slice("say('THE AUDITOR', ".length)}]`.replace(/'/g, '"')),
    ])
  })
})
