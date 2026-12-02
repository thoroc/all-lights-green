import { describe, expect, it } from 'bun:test'
import { roundOnBoth } from '../../../fixtures/games'

describe('renderLearned', () => {
  it.each([0, 1, 2, 3, 4, 5, 6, 7, 8, 9])(
    "shows station %i's lesson, etiquette point and tips as the original",
    place => {
      const both = roundOnBoth({ place, round: { won: 75 } })
      const [panel = ''] = both.port()
      const [want = ''] = both.original()
      const part = (html: string) => html.slice(html.indexOf('<div class="learned">'), html.indexOf('<label'))
      expect(part(panel)).toBe(part(want))
      expect(part(panel)).toContain('Learned: ')
    },
  )
})
