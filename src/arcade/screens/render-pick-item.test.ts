import { describe, expect, it } from 'bun:test'
import { roundOnBoth } from '../../../fixtures/games'

describe('renderPickItem', () => {
  it.each([5, 9])('draws log rows and diff context lines as the original: station %i', place => {
    const both = roundOnBoth({ place, round: { sel: { 2: true }, why: { 3: 'No.' } } })
    const [panel = ''] = both.port()
    const [want = ''] = both.original()
    expect(panel).toBe(want)
    expect(panel).toMatch(place === 5 ? /class="lrow"/ : /class="ctx/)
  })
})
