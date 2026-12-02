import { describe, expect, it } from 'bun:test'
import { roundOnBoth } from '../../../fixtures/games'

describe('renderAdmin', () => {
  const records = {
    participant_001: {
      completedAt: '2026-11-20T09:00:00.000Z',
      updatedAt: '2026-11-21T10:00:00.000Z',
      score: 981,
      sideQuests: 3,
      rank: 'Head of Basement',
    },
    participant_002: {
      completedAt: '2026-11-25T14:30:00.000Z',
      updatedAt: '2026-11-25T14:30:00.000Z',
      score: 640,
      sideQuests: 10,
      rank: 'Basement Engineer',
    },
  }
  it.each([{}, { participant_001: records.participant_001 }, records])(
    "lists who has completed the training, with the CSV button, as the original's: %o",
    async kept => {
      const both = roundOnBoth({ place: 0, save: { screen: 'admin' } })
      await Bun.sleep(1)
      const list = JSON.stringify(JSON.stringify(kept))
      both.inside(`localStorage.setItem('basement-bootcamp-completions-v1', ${list}); render()`)
      both.game.storage.write('basement-bootcamp-completions-v1', JSON.stringify(kept))
      await Bun.sleep(1)
      const [panel] = both.port()
      expect(panel).toBe(both.inside("document.getElementById('panel').innerHTML") as string)
    },
  )
  it('downloads the list as a CSV, and says the list could not be loaded when it cannot be read', () => {
    const both = roundOnBoth({ place: 0, save: { screen: 'admin' } })
    both.game.storage.write('basement-bootcamp-completions-v1', JSON.stringify(records))
    both.port()
    ;(document.querySelector('#panel .row .go') as HTMLButtonElement).click()
    expect(both.downloads[0]?.split('\r\n')[0]).toBe(
      'basement-bootcamp-completions.csv Name,Completed,Score,Rank,Side quests',
    )
    expect(document.querySelector('#panel .body > p.note')?.textContent).toBe('Saved.')
    both.game.storage.write('basement-bootcamp-completions-v1', '{not json')
    both.port()
    expect(document.querySelector('#panel .body > p')?.textContent).toBe('Could not load the list.')
  })
})
