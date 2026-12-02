import { describe, expect, it } from 'bun:test'
import { basementStations } from '../../basement-bootcamp'
import { basementFinished } from './basement-finished'

describe('basementFinished', () => {
  const store = (saved: string | null, fails = false) => ({
    read: () => {
      if (fails) throw new Error('blocked')
      return saved
    },
    write: () => undefined,
  })
  const ids = basementStations.flatMap(station => (station.id ? [station.id] : []))
  it("lets the player in once every Basement Bootcamp station has a score, as the original's gate, a 0 included", () => {
    const done = Object.fromEntries(ids.map((id, k) => [id, k === 3 ? 0 : 90]))
    expect(basementFinished(store(JSON.stringify({ done })))).toBe(true)
  })
  it('keeps them out with a station left, no save, a broken save, a save without done, or storage that fails', () => {
    const done = Object.fromEntries(ids.slice(1).map(id => [id, 90]))
    expect(
      [store(JSON.stringify({ done })), store(null), store('{"done":'), store('{}'), store(null, true)].map(
        basementFinished,
      ),
    ).toEqual([false, false, false, false, false])
  })
})
