import { describe, expect, it } from 'bun:test'
import { firstDifference } from './first-difference'

describe('firstDifference', () => {
  const shot = {
    markup: { hint: '', panel: '<p>a</p>' },
    storage: { save: '{}' },
    location: '/g.html',
    canvas: { calls: 2, hash: 'ab' },
    sound: [],
    downloads: [],
  }
  const golden = {
    name: 'j',
    steps: [
      { label: 'load', shot },
      { label: 'open', shot: structuredClone(shot) },
    ],
  }

  it('finds nothing when the played journey matches the golden', () => {
    expect(firstDifference(golden, structuredClone(golden))).toBeUndefined()
  })
  it('names the first step and part that differ', () => {
    const played = structuredClone(golden)
    played.steps[1]!.shot.markup.panel = '<p>b</p>'
    played.steps[1]!.shot.canvas.calls = 3
    expect(firstDifference(golden, played)).toBe('step 1 "open": markup.panel')
  })
  it('notices a part that only one side has', () => {
    const played = structuredClone(golden)
    played.steps[0]!.shot.storage = { save: '{}', extra: '1' } as typeof shot.storage
    expect(firstDifference(golden, played)).toBe('step 0 "load": storage.extra')
  })
  it('says when the number of steps differs', () => {
    expect(firstDifference(golden, { name: 'j', steps: [{ label: 'load', shot }] })).toBe('steps: 2 recorded, 1 played')
  })
})
