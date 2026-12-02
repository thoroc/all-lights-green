import { describe, expect, it } from 'bun:test'
import { roundOnBoth } from '../../../fixtures/games'

describe('renderQuest', () => {
  it.each([{}, { prompt: 1 }, { prompt: 0 }])('shows the side quest, ticked as saved, as the original: %o', q => {
    const both = roundOnBoth({ place: 0, round: { won: 100 }, save: { q } })
    both.port()
    const box = document.querySelector('#quest-prompt') as HTMLInputElement
    expect([box.checked, box.closest('label')?.outerHTML]).toEqual(
      JSON.parse(
        JSON.stringify(
          both.inside(
            "render(); var b = document.getElementById('quest-prompt'); [b.checked, b.closest('label').outerHTML]",
          ),
        ),
      ),
    )
  })
})
