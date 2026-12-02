import { describe, expect, it } from 'bun:test'
import { roundOnBoth } from '../../../fixtures/games'

describe('renderCertCard', () => {
  it("draws the certificate itself as the original's, and gives back the name line", async () => {
    const done = Object.fromEntries(
      ['prompt', 'clear', 'plan', 'spec', 'allow', 'data', 'trap', 'label', 'reply', 'merge'].map(id => [id, 80]),
    )
    const both = roundOnBoth({ place: 0, save: { screen: 'cert', done, name: 'participant_001', q: { spec: 1 } } })
    await Bun.sleep(1)
    both.port()
    both.original()
    expect(document.getElementById('cert')?.outerHTML).toBe(
      both.inside("document.getElementById('cert').outerHTML") as string,
    )
  })
})
