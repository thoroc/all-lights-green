import { describe, expect, it } from 'bun:test'
import { roundOnBoth } from '../../../fixtures/games'

describe('renderSortIntro', () => {
  it.each([false, true])('explains the sort game before START as the original, reduced motion %p', still => {
    const both = roundOnBoth({ place: 4, still })
    const [panel = ''] = both.port()
    expect(panel).toBe(both.original()[0] ?? '')
    expect(panel).toContain(still ? 'there is none' : '7-second bar')
  })
})
