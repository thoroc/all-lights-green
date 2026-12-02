import { describe, expect, it } from 'bun:test'
import { recordingContext } from '../../../fixtures/fakes'
import { testGame } from '../../../fixtures/games'
import { saveCertificate } from './save-certificate'

describe('saveCertificate', () => {
  it('saves the drawn certificate under the game name, or says it could not be drawn', () => {
    const { game, downloads } = testGame()
    const note = document.createElement('p')
    const drawn = { getContext: () => recordingContext([], 'c', null), toDataURL: () => `data:,${btoa('OK')}` }
    saveCertificate(
      { ...game, doc: { createElement: () => ({ getContext: () => null }) } as unknown as Document },
      note,
    )
    expect(note.textContent).toBe('Could not draw the certificate here. A screenshot works too.')
    saveCertificate({ ...game, doc: { createElement: () => drawn } as unknown as Document }, note)
    expect([note.textContent, downloads]).toEqual(['Saved.', ['basement-bootcamp-certificate.png 79,75']])
  })
})
