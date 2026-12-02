import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { RECORD_MESSAGES } from './record-messages'
import { showRecord } from './show-record'

describe('showRecord', () => {
  it("writes the record's state into the certificate's note, and does nothing without one", () => {
    const { game } = testGame()
    showRecord(game)
    const note = document.createElement('p')
    note.id = 'rec'
    document.body.appendChild(note)
    game.completion.state = 'saved'
    showRecord(game)
    expect(note.textContent).toBe(RECORD_MESSAGES.saved ?? 'missing')
    game.completion.state = ''
    showRecord(game)
    expect(note.textContent).toBe('')
  })
})
